import React, {useState, useRef, useCallback} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import VoiceBar from './components/VoiceBar';
import VoiceOverlay from './components/VoiceOverlay';

export default function NominationScreen() {
  const [text, setText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [asrResult, setAsrResult] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const handleRecordStart = useCallback(() => {
    setIsRecording(true);
    setAsrResult('');
    setShowConfirm(false);
  }, []);

  const handleRecordEnd = useCallback((result: string) => {
    setIsRecording(false);
    setAsrResult(result);
    setShowConfirm(true);
  }, []);

  const handleConfirm = useCallback(() => {
    setText(prev => (prev ? prev + ' ' + asrResult : asrResult));
    setShowConfirm(false);
    setAsrResult('');
    // 确认后收起键盘
    inputRef.current?.blur();
  }, [asrResult]);

  const handleCancel = useCallback(() => {
    setShowConfirm(false);
    setAsrResult('');
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>提名候选人</Text>

          {/* 候选人信息 */}
          <View style={styles.userInfo}>
            <Image
              source={{uri: 'https://placekitten.com/80/80'}}
              style={styles.avatar}
            />
            <View style={styles.userMeta}>
              <Text style={styles.userName}>孙婷(16200035)</Text>
              <View style={styles.tags}>
                <Text style={styles.tag}>CBP</Text>
                <Text style={styles.tag}>全职</Text>
              </View>
            </View>
          </View>

          {/* 推荐理由 */}
          <Text style={styles.label}>
            推荐理由<Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            ref={inputRef}
            style={styles.input}
            multiline
            placeholder="请描述推荐该员工成为候选人的理由"
            placeholderTextColor="#999"
            value={text}
            onChangeText={setText}
            textAlignVertical="top"
          />

          {/* 底部按钮 */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.cancelBtn}>
              <Text style={styles.cancelText}>取消</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.submitBtn}>
              <Text style={styles.submitText}>确认提交</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* 键盘上方吸附的语音按钮 */}
      <VoiceBar onRecordStart={handleRecordStart} onRecordEnd={handleRecordEnd} />

      {/* 录音确认浮层 */}
      {showConfirm && (
        <VoiceOverlay
          text={asrResult}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
          onReRecord={handleRecordStart}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  card: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#eee',
  },
  userMeta: {
    marginLeft: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  tags: {
    flexDirection: 'row',
    marginTop: 4,
  },
  tag: {
    fontSize: 12,
    color: '#F5A623',
    marginRight: 8,
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 8,
    color: '#333',
  },
  required: {
    color: '#FF3B30',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    minHeight: 120,
    color: '#333',
    backgroundColor: '#FAFAFA',
  },
  footer: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 16,
    color: '#666',
  },
  submitBtn: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5A623',
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
});
