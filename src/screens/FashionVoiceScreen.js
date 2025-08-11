import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useVoice from '../hooks/useVoice';
import { getFashionIdea } from '../services/geminiService';

export default function FashionVoiceScreen() {
  const { isRecording, startRecording, stopRecording, recordedText } = useVoice();
  const [loading, setLoading] = useState(false);
  const [fashionIdea, setFashionIdea] = useState('');

  const handleSendToGemini = async () => {
    if (!recordedText) return;
    setLoading(true);
    try {
      const idea = await getFashionIdea(recordedText);
      setFashionIdea(idea);
    } catch (error) {
      console.error(error);
      setFashionIdea('Error getting idea from Gemini.');
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎤 Speak Your Fashion Idea</Text>

      <TouchableOpacity
        style={[styles.micButton, isRecording && styles.micButtonActive]}
        onPress={isRecording ? stopRecording : startRecording}
      >
        <Ionicons name={isRecording ? "stop" : "mic"} size={40} color="#fff" />
      </TouchableOpacity>

      {recordedText ? (
        <View style={styles.transcription}>
          <Text style={styles.label}>You said:</Text>
          <Text style={styles.text}>{recordedText}</Text>
        </View>
      ) : null}

      <TouchableOpacity
        style={styles.sendButton}
        onPress={handleSendToGemini}
        disabled={!recordedText || loading}
      >
        <Text style={styles.sendButtonText}>
          {loading ? 'Thinking...' : 'Send to Gemini'}
        </Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#ff69b4" />}

      {fashionIdea ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>👗 Fashion Pattern Idea</Text>
          <Text style={styles.cardText}>{fashionIdea}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginVertical: 20,
  },
  micButton: {
    backgroundColor: '#ff69b4',
    borderRadius: 50,
    padding: 20,
    marginVertical: 20,
  },
  micButtonActive: {
    backgroundColor: '#e91e63',
  },
  transcription: {
    marginVertical: 10,
    paddingHorizontal: 15,
  },
  label: {
    fontWeight: 'bold',
    color: '#555',
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
  sendButton: {
    backgroundColor: '#ff69b4',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginVertical: 10,
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginTop: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 16,
    color: '#333',
  },
});
