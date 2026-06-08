import React, {useCallback, useRef, useState} from 'react';
import {Text, StyleSheet, Pressable} from 'react-native';
import Animated, {useAnimatedStyle} from 'react-native-reanimated';
import {useReanimatedKeyboardAnimation} from 'react-native-keyboard-controller';

interface VoiceBarProps {
  onRecordStart: () => void;
  onRecordEnd: (result: string) => void;
}

const MOCK_ASR_RESULTS = [
  '该员工主动表达过向QSC SL方向发展的意愿，熟练掌握生产区/服务区岗位操作标准，日常工作中能以积极专业的方式与团队沟通协作，并持续展现对顾客满意度的承诺。推荐纳入候选人储备池。',
  '工作积极主动，责任心强，具备良好的团队协作能力和沟通技巧，多次获得顾客好评。',
  '该员工在岗位上表现优异，具有较强的学习能力和执行力，能够高效完成各项工作任务。',
];

export default function VoiceBar({onRecordStart, onRecordEnd}: VoiceBarProps) {
  const {height, progress} = useReanimatedKeyboardAnimation();
  const [isPressed, setIsPressed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isRecordingRef = useRef(false);

  const animatedStyle = useAnimatedStyle(() => {
    // height.value 是负值（键盘弹起时如 -336），取绝对值作为 bottom
    const kbHeight = Math.abs(height.value);
    const visible = progress.value > 0.1;
    return {
      bottom: kbHeight,
      opacity: visible ? 1 : 0,
      pointerEvents: visible ? 'auto' : 'none',
    };
  });

  const handlePressIn = useCallback(() => {
    setIsPressed(true);
    isRecordingRef.current = true;
    onRecordStart();
  }, [onRecordStart]);

  const handlePressOut = useCallback(() => {
    if (!isRecordingRef.current) {
      return;
    }
    setIsPressed(false);
    isRecordingRef.current = false;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      const randomIdx = Math.floor(Math.random() * MOCK_ASR_RESULTS.length);
      onRecordEnd(MOCK_ASR_RESULTS[randomIdx]);
    }, 600);
  }, [onRecordEnd]);

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Pressable
        onLongPress={handlePressIn}
        onPressOut={handlePressOut}
        delayLongPress={150}
        style={[styles.button, isPressed && styles.buttonActive]}>
        <Text style={styles.icon}>🎙</Text>
        <Text style={[styles.text, isPressed && styles.textActive]}>
          {isPressed ? '松开结束' : '长按语音'}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F8F8F8',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E0E0E0',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ECECEC',
  },
  buttonActive: {
    backgroundColor: '#F5A623',
  },
  icon: {
    fontSize: 18,
    marginRight: 6,
  },
  text: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  textActive: {
    color: '#fff',
  },
});
