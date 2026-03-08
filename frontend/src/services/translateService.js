import {
  TranslateClient,
  TranslateTextCommand,
} from '@aws-sdk/client-translate';

const client = new TranslateClient({
  region: 'ap-south-1',
  credentials: {
    accessKeyId: process.env.REACT_APP_AWS_ACCESS_KEY,
    secretAccessKey: process.env.REACT_APP_AWS_SECRET_KEY,
  },
});

// Language code mapping for AWS Translate
const awsLangMap = {
  hi: 'hi',
  en: 'en',
  kn: 'kn',
  mr: 'mr',
  te: 'te',
};

// Simple fallback translations for common phrases
const fallbackTranslations = {
  // Common agricultural terms - Hindi
  ' irrigation ': ' सिंचाई ',
  ' water ': ' पानी ',
  ' crop ': ' फसल ',
  ' farm ': ' खेत ',
  ' field ': ' खेत ',
  ' farmer ': ' किसान ',
  ' harvest ': ' कटाई ',
  ' soil ': ' मिट्टी ',
  ' seed ': ' बीज ',
  ' fertilizer ': ' खाद ',
  ' pesticide ': ' कीटनाशक ',
  ' weather ': ' मौसम ',
  ' rain ': ' बारिश ',
  ' price ': ' भाव ',
  ' market ': ' मंडी ',
  ' money ': ' पैसे ',
  ' land ': ' जमीन ',
  // Common verbs
  ' do ': ' करें ',
  ' done ': ' किया ',
  ' needed ': ' चाहिए ',
  ' important ': ' जरूरी ',
  // Numbers
  ' one ': 'एक',
  ' two ': 'दो',
  ' three ': 'तीन',
  ' four ': 'चार',
  ' five ': 'पाँच',
};

// Simple word replacement for fallback
const simpleWordReplace = (text, targetLang) => {
  let result = text;

  if (targetLang === 'hi') {
    // Apply Hindi translations
    Object.keys(fallbackTranslations).forEach((key) => {
      const regex = new RegExp(key, 'gi');
      result = result.replace(regex, fallbackTranslations[key]);
    });
  }

  return result;
};

// Translate text from source language to target language
export const translateText = async (text, sourceLang, targetLang) => {
  // If same language, return original
  if (!text || sourceLang === targetLang) return text;

  // Check if AWS credentials are available
  const accessKey = process.env.REACT_APP_AWS_ACCESS_KEY;
  const secretKey = process.env.REACT_APP_AWS_SECRET_KEY;

  const sourceAwsLang = awsLangMap[sourceLang] || 'auto';
  const targetAwsLang = awsLangMap[targetLang] || 'hi';

  if (!accessKey || !secretKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
    console.warn('AWS credentials not configured. Using fallback translation.');
    return simpleWordReplace(text, targetLang);
  }

  try {
    const command = new TranslateTextCommand({
      Text: text,
      SourceLanguageCode: sourceAwsLang,
      TargetLanguageCode: targetAwsLang,
    });

    const response = await client.send(command);
    return response.TranslatedText;
  } catch (err) {
    console.error('Translate error:', err);
    return simpleWordReplace(text, targetLang);
  }
};

// Legacy function - translates TO Hindi (for backward compatibility)
export const translateToHindi = async (text, sourceLangCode) => {
  if (!sourceLangCode || sourceLangCode === 'hi') return text;

  // Check if AWS credentials are available
  const accessKey = process.env.REACT_APP_AWS_ACCESS_KEY;
  const secretKey = process.env.REACT_APP_AWS_SECRET_KEY;

  if (!accessKey || !secretKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
    console.warn('AWS credentials not configured. Using fallback translation.');
    return simpleWordReplace(text, 'hi');
  }

  const sourceAwsLang = awsLangMap[sourceLangCode] || 'auto';

  try {
    const command = new TranslateTextCommand({
      Text: text,
      SourceLanguageCode: sourceAwsLang,
      TargetLanguageCode: 'hi',
    });

    const response = await client.send(command);
    return response.TranslatedText;
  } catch (err) {
    console.error('Translate error:', err);
    return simpleWordReplace(text, 'hi');
  }
};

// Alternative: Use free MyMemory API for translation
export const translateWithFreeAPI = async (text, sourceLang, targetLang) => {
  if (!text || sourceLang === targetLang) return text;

  try {
    const langMap = {
      hi: 'hi',
      en: 'eng',
      kn: 'kan',
      mr: 'mar',
      te: 'tel',
    };

    const source = langMap[sourceLang] || 'eng';
    const target = langMap[targetLang] || 'hi';

    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.responseStatus === 200 && data.responseData.translatedText) {
      return data.responseData.translatedText;
    }

    throw new Error('Translation API failed');
  } catch (err) {
    console.error('Free translation error:', err);
    return simpleWordReplace(text, targetLang);
  }
};

// Legacy function for backward compatibility
export const translateToHindiWithFreeAPI = async (text, sourceLangCode) => {
  return translateWithFreeAPI(text, sourceLangCode, 'hi');
};
