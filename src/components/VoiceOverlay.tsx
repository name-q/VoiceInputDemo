import React, {useCallback, useRef, useState} from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';

interface VoiceOverlayProps {
  text: string;
  onConfirm: () => void;
  onCancel: () => void;
  onReRecord: () => void;
  onReRecordEnd: (result: string) => void;
}

const MOCK_ASR_RESULTS = [
  '该员工主动表达过向QSC SL方向发展的意愿，熟练掌握生产区/服务区岗位操作标准。',
  '工作积极主动，责任心强，具备良好的团队协作能力。',
  '该员工在岗位上表现优异，具有较强的学习能力和执行力。',
];

export default function VoiceOverlay({
  text,
  onConfirm,
  onCancel,
  onReRecord,
  onReRecordEnd,
}: VoiceOverlayProps) {
  const [isReRecording, setIsReRecording] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleReRecordStart = useCallback(() => {
    setIsReRecording(true);
    onReRecord();
  }, [onReRecord]);

  const handleReRecordEnd = useCallback(() => {
    setIsReRecording(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      const randomIdx = Math.floor(Math.random() * MOCK_ASR_RESULTS.length);
      onReRecordEnd(MOCK_ASR_RESULTS[randomIdx]);
    }, 600);
  }, [onReRecordEnd]);

  return (
    <View style={styles.container}>
      {/* ASR 识别结果 */}
      <View style={styles.resultCard}>
        <Text style={styles.resultText}>
          {isReRecording ? '正在聆听...' : text}
        </Text>
      </View>

      {/* 操作按钮 */}
      <View style={styles.actions}>
        <Pressable style={styles.cancelBtn} onPress={onCancel}>
          <Text style={styles.cancelIcon}>✕</Text>
        </Pressable>
        <Pressable style={styles.confirmBtn} onPress={onConfirm}>
          <Text style={styles.confirmIcon}>✓</Text>
        </Pressable>
      </View>

      {/* 底部按住重新说 */}
      <Pressable
        onLongPress={handleReRecordStart}
        onPressOut={handleReRecordEnd}
        delayLongPress={150}
        style={[styles.reRecordBtn, isReRecording && styles.reRecordBtnActive]}>
        <Text style={[styles.reRecordText, isReRecording && styles.reRecordTextActive]}>
          {isReRecording ? '松开结束' : '按住重新说'}
        </Text>
      </Pressable>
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
  reRecordBtn: {
    marginTop: 48,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  reRecordBtnActive: {
    backgroundColor: 'rgba(245,166,35,0.3)',
    borderColor: '#F5A623',
  },
  reRecordText: {
    fontSize: 15,
    color: '#999',
  },
  reRecordTextActive: {
    color: '#F5A623',
  },
});
