import React, {useCallback, useRef, useState} from 'react';
import {View, Text, StyleSheet, Pressable, Dimensions} from 'react-native';
import Animated, {useAnimatedStyle} from 'react-native-reanimated';
import {useReanimatedKeyboardAnimation} from 'react-native-keyboard-controller';

interface VoiceOverlayProps {
  text: string;
  onConfirm: () => void;
  onCancel: () => void;
  onReRecord: () => void;
  onReRecordEnd: (result: string) => void;
}

const {width: SCREEN_WIDTH} = Dimensions.get('window');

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
  const {height} = useReanimatedKeyboardAnimation();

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

  // 底部区域根据键盘高度上移
  const bottomStyle = useAnimatedStyle(() => {
    return {
      paddingBottom: Math.abs(height.value) + 20,
    };
  });

  return (
    <View style={styles.container}>
      {/* 顶部标题 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>提名候选人</Text>
      </View>

      {/* 中间区域：ASR结果 + 操作按钮 */}
      <View style={styles.content}>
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
      </View>

      {/* 底部按住重新说 - 自适应键盘高度 */}
      <Animated.View style={[styles.bottomArea, bottomStyle]}>
        {/* 彩色弧形装饰 */}
        <View style={styles.arcDecoration}>
          <View style={[styles.arc, styles.arcRed]} />
          <View style={[styles.arc, styles.arcOrange]} />
          <View style={[styles.arc, styles.arcYellow]} />
        </View>
        <Pressable
          onLongPress={handleReRecordStart}
          onPressOut={handleReRecordEnd}
          delayLongPress={150}
          style={[
            styles.reRecordBtn,
            isReRecording && styles.reRecordBtnActive,
          ]}>
          <Text
            style={[
              styles.reRecordText,
              isReRecording && styles.reRecordTextActive,
            ]}>
            {isReRecording ? '松开结束' : '按住重新说'}
          </Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(50,50,50,0.95)',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 16,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  resultCard: {
    backgroundColor: '#F5A623',
    borderRadius: 12,
    padding: 20,
    marginBottom: 40,
  },
  resultText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#333',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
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
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmIcon: {
    fontSize: 28,
    color: '#333',
    fontWeight: '600',
  },
  bottomArea: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  arcDecoration: {
    width: SCREEN_WIDTH,
    height: 40,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  arc: {
    position: 'absolute',
    width: SCREEN_WIDTH * 0.7,
    height: 80,
    borderRadius: SCREEN_WIDTH * 0.35,
    bottom: 0,
  },
  arcRed: {
    width: SCREEN_WIDTH * 0.8,
    height: 90,
    backgroundColor: 'rgba(229,57,53,0.3)',
  },
  arcOrange: {
    width: SCREEN_WIDTH * 0.7,
    height: 80,
    backgroundColor: 'rgba(245,166,35,0.3)',
  },
  arcYellow: {
    width: SCREEN_WIDTH * 0.6,
    height: 70,
    backgroundColor: 'rgba(255,235,59,0.3)',
  },
  reRecordBtn: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  reRecordBtnActive: {
    backgroundColor: 'rgba(245,166,35,0.3)',
  },
  reRecordText: {
    fontSize: 15,
    color: '#ccc',
    fontWeight: '500',
  },
  reRecordTextActive: {
    color: '#F5A623',
  },
});
