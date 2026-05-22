import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius, Shadows } from '../../config/theme';

export default function ChatListScreen() {
  const nav = useNavigation();

  return (
    <View style={s.root}>
      {/* Header */}
      <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={20} color="white" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Messages</Text>
        <View style={{ width: 44 }} />
      </LinearGradient>

      <View style={s.searchWrap}>
        <Ionicons name="search" size={20} color={Colors.muted} />
        <TextInput style={s.searchInput} placeholder="Rechercher une conversation..." placeholderTextColor={Colors.muted} />
      </View>

      <ScrollView style={s.scroll} contentContainerStyle={s.inner}>
        {[
          { id: '1', name: 'Moussa Diop', msg: 'On se rejoint où exactement ?', time: '14:23', unread: 2 },
          { id: '2', name: 'Awa Sow', msg: 'J\'arrive dans 5 minutes.', time: 'Hier', unread: 0 },
          { id: '3', name: 'Cheikh Ndiaye', msg: 'Merci pour le trajet !', time: 'Lun.', unread: 0 },
        ].map((c) => (
          <TouchableOpacity key={c.id} style={s.chatCard} activeOpacity={0.7} onPress={() => nav.navigate('ChatDetail' as any, { id: c.id })}>
            <View style={s.avatar}>
              <Text style={s.avatarTxt}>{c.name.substring(0, 2).toUpperCase()}</Text>
            </View>
            <View style={s.chatInfo}>
              <View style={s.chatTop}>
                <Text style={s.chatName}>{c.name}</Text>
                <Text style={[s.chatTime, c.unread > 0 && s.timeUnread]}>{c.time}</Text>
              </View>
              <View style={s.chatBottom}>
                <Text style={[s.chatMsg, c.unread > 0 && s.msgUnread]} numberOfLines={1}>{c.msg}</Text>
                {c.unread > 0 && <View style={s.unreadBadge}><Text style={s.unreadTxt}>{c.unread}</Text></View>}
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 52, paddingHorizontal: 20, paddingBottom: 20, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  backBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '600' },
  searchWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.card, margin: 20, paddingHorizontal: 16, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border },
  searchInput: { flex: 1, paddingVertical: 14, paddingLeft: 10, fontSize: 15, color: Colors.text },
  scroll: { flex: 1 },
  inner: { paddingHorizontal: 20, paddingBottom: 20 },
  chatCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.card, padding: 16, borderRadius: Radius.lg, marginBottom: 12, ...Shadows.sm, borderWidth: 1, borderColor: Colors.border },
  avatar: { width: 50, height: 50, borderRadius: 18, backgroundColor: Colors.primaryBg, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  avatarTxt: { fontSize: 16, fontWeight: '700', color: Colors.primaryDark },
  chatInfo: { flex: 1 },
  chatTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  chatName: { fontSize: 16, fontWeight: '600', color: Colors.text },
  chatTime: { fontSize: 12, color: Colors.mutedDark },
  timeUnread: { color: Colors.primary, fontWeight: '600' },
  chatBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chatMsg: { flex: 1, fontSize: 14, color: Colors.mutedDark, marginRight: 10 },
  msgUnread: { color: Colors.text, fontWeight: '600' },
  unreadBadge: { backgroundColor: Colors.primary, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 10 },
  unreadTxt: { color: 'white', fontSize: 10, fontWeight: '700' },
});
