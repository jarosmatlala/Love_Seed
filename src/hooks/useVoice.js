import { useEffect, useState, useCallback } from "react";
import Voice from "@react-native-voice/voice";

export default function useVoice() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedText, setRecordedText] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    Voice.onSpeechStart = () => setIsRecording(true);
    Voice.onSpeechEnd = () => setIsRecording(false);
    Voice.onSpeechResults = (e) => setRecordedText(e.value?.[0] || '');
    Voice.onSpeechError = (e) => setError(e.error?.message || 'Error');

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const startRecording = useCallback(async () => {
    setError(null);
    setRecordedText('');
    try {
      await Voice.start('en-US');
    } catch (e) {
      setError(e.message);
    }
  }, []);

  const stopRecording = useCallback(async () => {
    try {
      await Voice.stop();
    } catch (e) {
      setError(e.message);
    }
  }, []);

  return { isRecording, recordedText, error, startRecording, stopRecording };
}
