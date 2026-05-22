import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';

export default function ChatDetailScreen() {
  const nav = useNavigation();
  const [msg, setMsg] = useState('');

  return (
    <KeyboardAvoidingView style={s.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {/* Header */}
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <View style={s.headerContent}>
          <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}>
            <Ionicons name="chevron-back" size={20} color="white" />
          </TouchableOpacity>
          <View style={s.headerInfo}>
            <Text style={s.headerTitle}>Moussa Diop</Text>
            <Text style={s.headerSub}>En ligne</Text>
          </View>
          <TouchableOpacity style={s.callBtn}>
            <Ionicons name="call" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={s.scroll} contentContainerStyle={s.inner}>
        {/* Mock Messages */}
        <View style={s.msgWrapLeft}>
          <View style={s.msgBoxLeft}>
            <Text style={s.msgTxtLeft}>Salut ! Tu es où ?</Text>
          </View>
          <Text style={s.msgTimeLeft}>14:20</Text>
        </View>

        <View style={s.msgWrapRight}>
          <View style={s.msgBoxRight}>
            <Text style={s.msgTxtRight}>Je suis devant la boulangerie.</Text>
          </View>
          <Text style={s.msgTimeRight}>14:21</Text>
        </View>

        <View style={s.msgWrapLeft}>
          <View style={s.msgBoxLeft}>
            <Text style={s.msgTxtLeft}>Ok, j'arrive dans 2 minutes.</Text>
          </View>
          <Text style={s.msgTimeLeft}>14:22</Text>
        </View>
      </ScrollView>

      {/* Input Area */}
      <View style={s.inputArea}>
        <TouchableOpacity style={s.attachBtn}>
          <Ionicons name="add" size={24} color={Colors.mutedDark} />
        </TouchableOpacity>
        <TextInput
          style={s.input}
          placeholder="Écrire un message..."
          value={msg}
          onChangeText={setMsg}
          placeholderTextColor={Colors.muted}
          multiline
        />
        <TouchableOpacity style={[s.sendBtn, msg.length > 0 && { backgroundColor: Colors.primary }]}>
          <Ionicons name="send" size={18} color={msg.length > 0 ? 'white' : Colors.muted} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f8fafc' },
  header: { paddingTop: 52, paddingHorizontal: 20, paddingBottom: 20, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  headerContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  headerInfo: { alignItems: 'center' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '600' },
  headerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },
  callBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  scroll: { flex: 1 },
  inner: { padding: 20, gap: 16 },
  msgWrapLeft: { alignItems: 'flex-start', maxWidth: '80%' },
  msgBoxLeft: { backgroundColor: 'white', padding: 14, borderTopLeftRadius: 16, borderTopRightRadius: 16, borderBottomRightRadius: 16, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  msgTxtLeft: { color: Colors.text, fontSize: 15, lineHeight: 20 },
  msgTimeLeft: { color: Colors.mutedDark, fontSize: 11, marginTop: 4, marginLeft: 4 },
  msgWrapRight: { alignItems: 'flex-end', maxWidth: '80%', alignSelf: 'flex-end' },
  msgBoxRight: { backgroundColor: Colors.primary, padding: 14, borderTopLeftRadius: 16, borderTopRightRadius: 16, borderBottomLeftRadius: 16, ...Shadows.sm },
  msgTxtRight: { color: 'white', fontSize: 15, lineHeight: 20 },
  msgTimeRight: { color: Colors.mutedDark, fontSize: 11, marginTop: 4, marginRight: 4 },
  inputArea: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: 'white', borderTopWidth: 1, borderTopColor: Colors.border },
  attachBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  input: { flex: 1, backgroundColor: '#f1f5f9', borderRadius: 20, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12, fontSize: 15, color: Colors.text, maxHeight: 100 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#f1f5f9', justifyContent: 'center', alignItems: 'center', marginLeft: 12 },
});
