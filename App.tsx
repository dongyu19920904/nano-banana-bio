
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { ImageViewer } from './components/ImageViewer';
import { ImageUploader } from './components/ImageUploader';
import { HistoryPanel } from './components/HistoryPanel';
import { SettingsBar } from './components/SettingsBar';
import { ModeSelector } from './components/ModeSelector';
import { generatePortrait, editPortrait } from './services/geminiService';
import { fileToBase64, addWatermark } from './utils/imageUtils';
import type { PromptOptions, Lang, Theme, Mode, HistoryItem, UploadedImage } from './types';
import { CONTROL_GROUPS } from './constants';

const App: React.FC = () => {
  const isMobile = window.innerWidth < 768;

  const [lang, setLang] = useState<Lang>('zh');
  const [theme, setTheme] = useState<Theme>(isMobile ? 'light' : 'dark');
  const [mode, setMode] = useState<Mode>(isMobile ? 'image-to-image' : 'text-to-image');
  const [isHistoryVisible, setIsHistoryVisible] = useState(!isMobile);
  
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [promptOptions, setPromptOptions] = useState<PromptOptions>({});
  
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleOptionsChange = useCallback((newOptions: PromptOptions) => {
    setPromptOptions(newOptions);
  }, []);

  const handleClearOptions = useCallback(() => {
    setPromptOptions({});
  }, []);

  const handleLuckyChoice = useCallback(() => {
    const newOptions: PromptOptions = {};
    CONTROL_GROUPS.forEach(group => {
        group.controls.forEach(category => {
            const availableOptions = category.options.filter(opt => opt.value !== '');
            if (availableOptions.length > 0) {
                const randomIndex = Math.floor(Math.random() * availableOptions.length);
                const randomOption = availableOptions[randomIndex];
                if (randomOption) {
                    newOptions[category.id] = randomOption.value;
                }
            }
        });
    });
    // Keep supplementary prompt if it exists
    setPromptOptions(currentOptions => ({
        ...newOptions,
        supplementary: currentOptions.supplementary || ''
    }));
  }, []);

  const handleImageChange = useCallback(async (file: File | null) => {
    if (file) {
      try {
        const { base64, mimeType } = await fileToBase64(file);
        const objectUrl = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          setUploadedImage({ 
            base64, 
            mimeType, 
            url: objectUrl,
            width: img.width,
            height: img.height,
          });
        };
        img.src = objectUrl;
        setGeneratedImageUrl(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to process image.');
      }
    } else {
      setUploadedImage(null);
    }
  }, []);
  
  const handleCloseImage = useCallback(() => {
    setUploadedImage(null);
    setGeneratedImageUrl(null);
  }, []);

  const handleModeChange = useCallback((newMode: Mode) => {
    setMode(newMode);
    setError(null);
    setGeneratedImageUrl(null);
    setUploadedImage(null);
    setPromptOptions({});
  }, []);

  const handleGenerateOrEdit = async () => {
    setIsLoading(true);
    setError(null);
    if (mode === 'text-to-image') {
        setGeneratedImageUrl(null);
    }

    const buildPrompt = () => {
        const getOptionLabel = (id: string) => {
            const value = promptOptions[id];
            if (!value) return '';
            const allControls = CONTROL_GROUPS.flatMap(g => g.controls);
            const category = allControls.find(c => c.id === id);
            if (!category) return '';
            const option = category.options.find(o => o.value === value);
            return option?.label['en'] || '';
        };

        const selectedOptionsByGroup: Record<string, string[]> = {};
        CONTROL_GROUPS.forEach(group => {
            const groupName = group.name.en;
            selectedOptionsByGroup[groupName] = [];
            group.controls.forEach(cat => {
                const label = getOptionLabel(cat.id);
                if (label) {
                    selectedOptionsByGroup[groupName].push(`${cat.name.en}: ${label}`);
                }
            });
        });
        
        const supplementaryPromptText = promptOptions.supplementary || '';
        // Medical specific base quality prompt
        const qualityEnhancers = "Scientifically accurate, professional medical illustration, high resolution, detailed anatomy, educational quality, clean background.";

        if (mode === 'image-to-image') {
            let changesList = Object.entries(selectedOptionsByGroup)
                .filter(([, options]) => options.length > 0)
                .map(([groupName, options]) => {
                    const optionsText = options.map(opt => `- ${opt}`).join('\n');
                    return `**${groupName} Adjustments:**\n${optionsText}`;
                })
                .join('\n\n');
            
            if (supplementaryPromptText) {
                changesList += `${changesList ? '\n\n' : ''}**Specific Instructions:**\n- ${supplementaryPromptText}`;
            }

            if (!changesList) {
                return "Enhance the clarity and quality of this medical image. CRUCIAL: Preserve anatomical accuracy. Remove noise and improve labeling visibility if any. Response must be image only.";
            }
      
            return `Edit this medical image/sketch. CRUCIAL: Preserve the underlying anatomical structure. Apply ONLY the following changes:\n\n${changesList}\n\nEnsure the result is a professional medical illustration suitable for a textbook. Response must be image only.`;
        }
        
        // Text-to-Image Logic (Medical)
        const organ = getOptionLabel('organ_region') || 'Anatomy';
        const system = getOptionLabel('system');
        const demographic = getOptionLabel('subject_type');
        
        const subject = [demographic, system, organ].filter(Boolean).join(', ');
        
        const view = getOptionLabel('view_angle') || 'Standard view';
        const style = getOptionLabel('render_style') || 'Professional Medical Illustration';
        const modality = getOptionLabel('imaging_modality');
        
        const finalStyle = modality || style;

        let narrative = `Create a ${finalStyle} of ${subject}. The view is ${view}.`;

        const pathology = selectedOptionsByGroup['Pathology'] || [];
        if (pathology.length > 0) {
            narrative += `\n\n**Pathology & Condition:** ${pathology.join('; ')}.`;
        }
        
        const composition = selectedOptionsByGroup['Perspective'] || [];
        if (composition.length > 0) {
            narrative += `\n\n**Composition:** ${composition.join('; ')}.`;
        }

        if (supplementaryPromptText) {
            narrative += `\n\n**Additional Details:** ${supplementaryPromptText}.`;
        }
        
        narrative += `\n\n**Quality Standards:** ${qualityEnhancers}`;

        return narrative.replace(/\s\s+/g, ' ').trim();
    };

    try {
      const prompt = buildPrompt();
      let generatedImageBase64: string;

      if (mode === 'image-to-image' && uploadedImage) {
        generatedImageBase64 = await editPortrait(uploadedImage.base64, uploadedImage.mimeType, prompt);
      } else {
        generatedImageBase64 = await generatePortrait(prompt);
      }
      
      const watermarkedImageBase64 = await addWatermark(generatedImageBase64);
      const finalImageUrl = `data:image/png;base64,${watermarkedImageBase64}`;
      setGeneratedImageUrl(finalImageUrl);

      // Add to history
      const newHistoryItem: HistoryItem = {
        id: Date.now(),
        imageUrl: finalImageUrl,
        options: promptOptions,
        mode,
        originalImageBase64: uploadedImage?.base64,
        originalImageMimeType: uploadedImage?.mimeType,
      };
      setHistory(prev => [newHistoryItem, ...prev]);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      setError(errorMessage);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRestoreHistory = useCallback((item: HistoryItem) => {
    setMode(item.mode);
    setPromptOptions(item.options);
    setGeneratedImageUrl(item.imageUrl);

    if (item.mode === 'image-to-image' && item.originalImageBase64 && item.originalImageMimeType) {
        const dataUrl = `data:${item.originalImageMimeType};base64,${item.originalImageBase64}`;
        const img = new Image();
        img.onload = () => {
            setUploadedImage({
                url: dataUrl,
                base64: item.originalImageBase64!,
                mimeType: item.originalImageMimeType!,
                width: img.width,
                height: img.height,
            });
        };
        img.src = dataUrl;
    } else {
        setUploadedImage(null);
    }
  }, []);

  const hasSelectedOptions = Object.values(promptOptions).some(val => val !== '');
  const canGenerate = mode === 'text-to-image' ? hasSelectedOptions : !!uploadedImage;

  return (
    <div className="min-h-screen flex flex-col p-4 sm:p-6 lg:p-8">
      <header className="w-full max-w-screen-2xl mx-auto flex flex-nowrap justify-between items-baseline gap-4 mb-6 border-b border-gray-200 dark:border-gray-800 pb-4">
        <Header />
        <SettingsBar 
          lang={lang} onLangChange={setLang} 
          theme={theme} onThemeChange={setTheme}
          isHistoryVisible={isHistoryVisible} onHistoryToggle={() => setIsHistoryVisible(v => !v)}
        />
      </header>
      <main className={`w-full max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow`}>
        
        {/* Middle Column: Viewer/Uploader */}
        <div className={`w-full flex-grow flex flex-col bg-white dark:bg-black rounded-xl p-4 sm:p-6 lg:order-2 ${isHistoryVisible ? 'lg:col-span-6' : 'lg:col-span-9'}`}>
          <div className="text-center mb-6 flex-shrink-0">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-extralight tracking-wide text-gray-700 dark:text-gray-300 whitespace-nowrap">
              Medical Illustrator｜AI 医学插画师
            </h2>
          </div>
          <div className="flex-grow min-h-0">
            {mode === 'image-to-image' && !uploadedImage ? (
              <ImageUploader onImageChange={handleImageChange} lang={lang} />
            ) : (
              <ImageViewer
                generatedImageUrl={generatedImageUrl}
                originalImageUrl={uploadedImage?.url ?? null}
                imageDimensions={uploadedImage ? { w: uploadedImage.width, h: uploadedImage.height } : null}
                isLoading={isLoading}
                mode={mode}
                lang={lang}
                onCloseImage={mode === 'image-to-image' && uploadedImage ? handleCloseImage : undefined}
              />
            )}
          </div>
        </div>

        {/* Left Column: Controls */}
        <div className="lg:col-span-3 w-full bg-white dark:bg-black rounded-xl p-4 sm:p-6 flex flex-col lg:order-1">
          <div className="order-1 lg:order-1">
             <ModeSelector mode={mode} onModeChange={handleModeChange} lang={lang} />
          </div>
          
          <div className="order-3 lg:order-2 mt-4 flex-grow">
            <ControlPanel 
              options={promptOptions} 
              onOptionsChange={handleOptionsChange} 
              onClearOptions={handleClearOptions}
              onLuckyChoice={handleLuckyChoice}
              lang={lang}
              mode={mode}
            />
          </div>

          <div className="order-2 lg:order-3">
            <button
              onClick={handleGenerateOrEdit}
              disabled={isLoading || !canGenerate}
              className="w-full mt-4 lg:mt-6 bg-pink-accent hover:bg-pink-accent/90 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 disabled:bg-gray-300 dark:disabled:bg-gray-700 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading 
                ? (lang === 'en' ? 'Generating...' : '生成中...') 
                : `✨ ${lang === 'en' ? 'Generate' : '生成'}`
              }
            </button>
            {error && <p className="text-pink-accent/90 mt-4 text-center text-sm">{error}</p>}
          </div>
        </div>

        {/* Right Column: History */}
        {isHistoryVisible && (
            <div className="lg:col-span-3 w-full bg-white dark:bg-black rounded-xl p-4 sm:p-6 lg:order-3">
               <HistoryPanel history={history} onRestore={handleRestoreHistory} lang={lang} />
            </div>
        )}
      </main>
    </div>
  );
};

export default App;
