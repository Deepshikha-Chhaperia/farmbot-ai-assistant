// Live translation utility - Google Translate style dynamic translation
// Supports real-time UI language switching between Hindi and English

interface TranslationResult {
    originalText: string;
    translatedText: string;
    fromLanguage: string;
    toLanguage: string;
}

/**
 * Live translation using Google Translate API
 * This provides real-time translation like Google Translate
 */
export const translateTextLive = async (
    text: string,
    fromLang: string,
    toLang: string
): Promise<string> => {
    if (!text?.trim()) {
        console.log('TRANSLATE: No text to translate (empty or null)');
        return text;
    }
    
    if (fromLang === toLang) {
        console.log('TRANSLATE: Same language, no translation needed');
        return text;
    }

    console.log('TRANSLATE: Live translating from', fromLang, 'to', toLang);

    try {
        // Convert language codes to Google Translate format
        const fromCode = getGoogleLangCode(fromLang);
        const toCode = getGoogleLangCode(toLang);
        
        // Use Google Translate API (free version)
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${fromCode}&tl=${toCode}&dt=t&q=${encodeURIComponent(text)}`;
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data && data[0] && data[0][0] && data[0][0][0]) {
            const translatedText = data[0][0][0];
            console.log('TRANSLATE: Success -', text, '->', translatedText);
            return translatedText;
        } else {
            // Fallback to MyMemory API if Google fails
            return await fallbackTranslation(text, fromCode, toCode);
        }
    } catch (error) {
        console.error('TRANSLATE: Google Translate failed:', error);
        const fromCode = getGoogleLangCode(fromLang);
        const toCode = getGoogleLangCode(toLang);
        return await fallbackTranslation(text, fromCode, toCode);
    }
};

/**
 * Fallback translation using MyMemory API
 */
async function fallbackTranslation(text: string, from: string, to: string): Promise<string> {
    try {
        console.log('TRANSLATE: Using fallback MyMemory API');
        
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.responseData && data.responseData.translatedText) {
            const translatedText = data.responseData.translatedText;
            console.log('TRANSLATE: Fallback success -', text, '->', translatedText);
            return translatedText;
        } else {
            console.warn('TRANSLATE: All APIs failed, returning original text');
            return text;
        }
    } catch (error) {
        console.error('TRANSLATE: Fallback translation failed:', error);
        return text;
    }
}

/**
 * Convert language codes to Google Translate format
 */
function getGoogleLangCode(langCode: string): string {
    const mapping: { [key: string]: string } = {
        'hi-IN': 'hi',
        'en-IN': 'en',
        'bn-IN': 'bn',
        'ta-IN': 'ta',
        'te-IN': 'te',
        'mr-IN': 'mr',
        'gu-IN': 'gu',
        'pa-IN': 'pa',
        'kn-IN': 'kn',
        'ml-IN': 'ml',
        'or-IN': 'or',
        'as-IN': 'as'
    };
    return mapping[langCode] || langCode.split('-')[0];
}

/**
 * Transliterate name using Google Input Tools API
 * This properly converts between scripts without changing meaning
 * English -> Hindi: "Ram" -> "राम"
 * Hindi -> English: "राम" -> "Ram"
 */
async function transliterateName(name: string, targetLanguage: string): Promise<string> {
    if (!name || !name.trim()) return name;
    
    // Detect if name is already in Devanagari (Hindi script)
    const isDevanagari = /[\u0900-\u097F]/.test(name);
    
    // If target is English
    if (targetLanguage === 'en-IN' || targetLanguage === 'en') {
        if (isDevanagari) {
            // Convert Hindi to English using transliteration (not translation)
            try {
                // Method 1: Try Google Translate transliteration
                const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=hi&tl=en&dt=t&q=${encodeURIComponent(name)}`;
                const response = await fetch(url);
                const data = await response.json();
                
                // Get the transliterated text from response
                if (data && data[0] && data[0][0] && data[0][0][0]) {
                    const romanized = data[0][0][0];
                    console.log('TRANSLITERATE: Hindi->English', name, '->', romanized);
                    return romanized;
                }
            } catch (error) {
                console.error('Google Translate transliteration failed:', error);
            }
            
            // Method 2: Fallback - Try MyMemory
            try {
                const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(name)}&langpair=hi|en`;
                const response = await fetch(url);
                const data = await response.json();
                
                if (data && data.responseData && data.responseData.translatedText) {
                    const result = data.responseData.translatedText;
                    console.log('TRANSLITERATE: Hindi->English (fallback)', name, '->', result);
                    return result;
                }
            } catch (error) {
                console.error('Fallback transliteration failed:', error);
            }
        }
        // Already in English, return as-is
        return name;
    }
    
    // If target is Hindi
    if (targetLanguage === 'hi-IN' || targetLanguage === 'hi') {
        if (isDevanagari) {
            // Already in Hindi, return as-is
            return name;
        }
        
        // Convert English to Hindi using Google Input Tools transliteration API
        try {
            const url = `https://inputtools.google.com/request?text=${encodeURIComponent(name)}&itc=hi-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8&app=demopage`;
            
            const response = await fetch(url);
            const data = await response.json();
            
            // Google Input Tools returns transliteration suggestions
            if (data && data[0] === 'SUCCESS' && data[1] && data[1][0] && data[1][0][1] && data[1][0][1][0]) {
                const transliterated = data[1][0][1][0];
                console.log('TRANSLITERATE: English->Hindi', name, '->', transliterated);
                return transliterated;
            }
        } catch (error) {
            console.error('Google Input Tools failed:', error);
        }
        
        // Fallback: Try MyMemory transliteration
        try {
            const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(name)}&langpair=en|hi&mt=1`;
            const response = await fetch(url);
            const data = await response.json();
            
            if (data && data.responseData && data.responseData.translatedText) {
                const result = data.responseData.translatedText;
                console.log('TRANSLITERATE: English->Hindi (fallback)', name, '->', result);
                return result;
            }
        } catch (error) {
            console.error('Fallback transliteration failed:', error);
        }
    }
    
    // Final fallback: If all APIs fail, return original name
    // This ensures we don't lose the name even if transliteration fails
    console.log('TRANSLITERATE: All methods failed, keeping original:', name);
    return name;
}

/**
 * Translate profile data in real-time when language is changed
 */
export async function translateProfileDataLive(profileData: any, targetLanguage: string) {
    console.log('TRANSLATE: Starting live profile data translation to', targetLanguage);
    
    try {
        const translated = { ...profileData };
        
        // Determine source language (assume current UI language)
        const sourceLanguage = targetLanguage === 'hi-IN' ? 'en-IN' : 'hi-IN';
        
        // TRANSLITERATE NAME (not translate) - Convert script, keep same name
        // "Ram" in English -> "राम" in Hindi (same name, different script)
        if (profileData.name && typeof profileData.name === 'string') {
            translated.name = await transliterateName(profileData.name, targetLanguage);
        }
        
        // DO NOT TRANSLATE VILLAGE - Village names remain the same (e.g., "Pune" stays "Pune", not translated)
        if (profileData.village && typeof profileData.village === 'string') {
            // Keep the original village name - DO NOT TRANSLATE
            translated.village = profileData.village;
        }
        
        // Translate crop type (e.g., "Wheat" <-> "गेहूं")
        if (profileData.cropType && typeof profileData.cropType === 'string') {
            translated.cropType = await translateTextLive(profileData.cropType, sourceLanguage, targetLanguage);
        }
        
        if (profileData.location && typeof profileData.location === 'string') {
            translated.location = await translateTextLive(profileData.location, sourceLanguage, targetLanguage);
        }
        
        if (profileData.farmingType && typeof profileData.farmingType === 'string') {
            translated.farmingType = await translateTextLive(profileData.farmingType, sourceLanguage, targetLanguage);
        }
        
        if (profileData.primaryCrops && Array.isArray(profileData.primaryCrops)) {
            translated.primaryCrops = await Promise.all(
                profileData.primaryCrops.map((crop: string) => 
                    translateTextLive(crop, sourceLanguage, targetLanguage)
                )
            );
        }

        console.log('TRANSLATE: Profile data translation completed');
        return translated;
    } catch (error) {
        console.error('TRANSLATE: Profile data translation failed:', error);
        return profileData;
    }
}

/**
 * Translate an array of UI texts (for bulk translation)
 */
export async function translateUITexts(
    texts: string[], 
    fromLang: string, 
    toLang: string
): Promise<string[]> {
    console.log('TRANSLATE: Bulk translating', texts.length, 'UI texts');
    
    try {
        const translations = await Promise.all(
            texts.map(text => translateTextLive(text, fromLang, toLang))
        );
        
        console.log('TRANSLATE: Bulk translation completed');
        return translations;
    } catch (error) {
        console.error('TRANSLATE: Bulk translation failed:', error);
        return texts;
    }
}

/**
 * Detect if text is likely Hindi or English (basic detection)
 */
export function detectLanguage(text: string): 'hi-IN' | 'en-IN' {
    if (!text) return 'en-IN';
    
    // Check for Devanagari characters (Hindi)
    const hindiRegex = /[\u0900-\u097F]/;
    
    if (hindiRegex.test(text)) {
        return 'hi-IN';
    } else {
        return 'en-IN';
    }
}