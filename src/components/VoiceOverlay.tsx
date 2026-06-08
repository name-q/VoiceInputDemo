import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

interface VoiceOverlayProps {
  text: string;
  onConfirm: () => void;
  onCancel: () => void;
  onReRecord: () => void;
}

export default function VoiceOverlay({
  text,
  onConfirm,
  onCancel,
}: VoiceOverlayProps) {
  return (
    <View style={styles.container}>
      {/* ASR 识别结果 */}
      <View style={styles.resultCard}>
        <Text style={styles.resultText}>{text}</Text>
      </View>

      {/* 操作按钮 */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
          <Text style={styles.cancelIcon}>✕</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm}>
          <Text style={styles.confirmIcon}>✓</Text>
        </TouchableOpacity>
      </View>

      {/* 底部提示 */}
      <Text style={styles.hint}>按住重新说</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  resultCard: {
    backgroundColor: '#F5A623',
    borderRadius: 12,
    padding: 20,
    marginBottom: 40,
    width: '100%',
  },
  resultText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 60,
  },
  cancelBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E53935',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelIcon: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '600',
  },
  confirmBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmIcon: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '600',
  },
  hint: {
    marginTop: 40,
    fontSize: 14,
    color: '#999',
  },
});
