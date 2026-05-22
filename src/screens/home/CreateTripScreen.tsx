import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Platform, ActivityIndicator, KeyboardAvoidingView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Colors, Radius, Shadows } from '../../config/theme';

const STEPS = ['Itinéraire', 'Date & Heure', 'Tarif', 'Confirmation'];
const TOTAL = 4;

export default function CreateTripScreen() {
  const nav = useNavigation();
  const [step, setStep] = useState(1);
  
  // Step 1
  const [depart, setDepart] = useState('');
  const [arrivee, setArrivee] = useState('');
  
  // Step 2
  const [date, setDate] = useState(new Date());
  const [timeFrom, setTimeFrom] = useState(new Date());
  const [timeTo, setTimeTo] = useState(new Date(Date.now() + 2 * 60 * 60 * 1000));
  const [mode, setMode] = useState<'date' | 'time'>('date');
  const [showPicker, setShowPicker] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<'date' | 'from' | 'to'>('date');
  const [seats, setSeats] = useState(2);

  // Step 3
  const [price, setPrice] = useState('');
  const [prefs, setPrefs] = useState<string[]>([]);
  const PREF_LIST = ['🚭 Non-fumeur', '🎶 Musique OK', '💬 Animé', '❄️ Clim', '🐾 Animaux OK', '🍱 Repas OK'];

  // Step 4
  const [isPublishing, setIsPublishing] = useState(false);

  const togglePref = (p: string) => setPrefs(f => f.includes(p) ? f.filter(x => x !== p) : [...f, p]);

  const handlePublish = () => {
    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      nav.goBack();
    }, 2000);
  };

  const nextStep = () => step < TOTAL ? setStep(s => s + 1) : handlePublish();
  const prevStep = () => step > 1 ? setStep(s => s - 1) : nav.goBack();

  const showDatePicker = (target: 'date' | 'from' | 'to') => {
    setPickerTarget(target);
    setMode(target === 'date' ? 'date' : 'time');
    setShowPicker(true);
  };

  const onChangePicker = (event: any, selectedDate?: Date) => {
    setShowPicker(Platform.OS === 'ios');
    if (selectedDate) {
      if (pickerTarget === 'date') setDate(selectedDate);
      else if (pickerTarget === 'from') setTimeFrom(selectedDate);
      else setTimeTo(selectedDate);
    }
  };

  const formattedDate = date.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const formattedTimeFrom = timeFrom.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const formattedTimeTo = timeTo.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  return (
    <KeyboardAvoidingView style={s.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      
      {/* Header Progress */}
      <View style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={prevStep} activeOpacity={0.8}>
          <Ionicons name="chevron-back" size={20} color={Colors.text} />
        </TouchableOpacity>
        <View style={s.progressWrap}>
          <View style={s.progressTextRow}>
            <Text style={s.stepTitle}>{STEPS[step - 1]}</Text>
            <Text style={s.stepCount}>{step}/{TOTAL}</Text>
          </View>
          <View style={s.progressBarBg}>
            <LinearGradient 
              colors={['#fdba74', Colors.primaryDark]} 
              start={{x: 0, y: 0}} end={{x: 1, y: 0}} 
              style={[s.progressBarFill, { width: `${(step / TOTAL) * 100}%` }]} 
            />
          </View>
        </View>
      </View>

      <ScrollView style={s.scroll} contentContainerStyle={s.inner} keyboardShouldPersistTaps="handled">
        {/* ================= STEP 1: ITINERAIRE ================= */}
        {step === 1 && (
          <View>
            <Text style={s.h1}>Où allez-vous ?</Text>
            <Text style={s.subH1}>Saisissez votre itinéraire pour trouver des passagers.</Text>

            <View style={s.card}>
              <View style={s.routeDeco}>
                <View style={[s.dot, { backgroundColor: Colors.secondary }]} />
                <View style={s.line} />
                <View style={[s.dot, { backgroundColor: Colors.red }]} />
              </View>
              
              <View style={s.routeInputs}>
                <View style={s.formGroup}>
                  <Text style={s.label}>Lieu de départ</Text>
                  <TextInput style={s.input} placeholder="Ex: Dakar, Plateau" value={depart} onChangeText={setDepart} placeholderTextColor={Colors.muted} />
                </View>
                
                <TouchableOpacity style={s.swapBtn} onPress={() => { const t = depart; setDepart(arrivee); setArrivee(t); }}>
                  <Ionicons name="swap-vertical" size={16} color={Colors.mutedDark} />
                </TouchableOpacity>

                <View style={[s.formGroup, { marginTop: 16 }]}>
                  <Text style={s.label}>Destination</Text>
                  <TextInput style={s.input} placeholder="Ex: Thiès, Centre" value={arrivee} onChangeText={setArrivee} placeholderTextColor={Colors.muted} />
                </View>
              </View>
            </View>

            <View style={s.infoBanner}>
              <View style={s.infoIconWrap}><Ionicons name="git-merge" size={20} color="#0ea5e9" /></View>
              <View style={{ flex: 1 }}>
                <Text style={s.infoBannerTitle}>Étapes intermédiaires</Text>
                <Text style={s.infoBannerSub}>Ajoutez des arrêts pour rentabiliser.</Text>
              </View>
              <TouchableOpacity style={s.infoBannerBtn}>
                <Text style={s.infoBannerBtnTxt}>+ Ajouter</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* ================= STEP 2: DATE & HEURE ================= */}
        {step === 2 && (
          <View>
            <Text style={s.h1}>Quand partez-vous ?</Text>
            <Text style={s.subH1}>Définissez la date et l'heure de votre trajet.</Text>

            <View style={s.cardStack}>
              <Text style={s.labelUpper}><Ionicons name="calendar" color={Colors.primary} size={14} /> DATE DU TRAJET</Text>
              <TouchableOpacity style={s.pickerBtn} onPress={() => showDatePicker('date')}>
                <Ionicons name="calendar-outline" size={20} color={Colors.muted} style={s.pickerIcon} />
                <Text style={s.pickerTxt}>{formattedDate}</Text>
              </TouchableOpacity>

              <View style={{ flexDirection: 'row', gap: 16, marginTop: 20 }}>
                <View style={{ flex: 1 }}>
                  <Text style={s.labelUpper}><Ionicons name="time" color={Colors.secondary} size={14} /> DÉPART</Text>
                  <TouchableOpacity style={s.pickerBtn} onPress={() => showDatePicker('from')}>
                    <Ionicons name="time-outline" size={20} color={Colors.muted} style={s.pickerIcon} />
                    <Text style={s.pickerTxt}>{formattedTimeFrom}</Text>
                  </TouchableOpacity>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.labelUpper}><Ionicons name="time" color={Colors.red} size={14} /> ARRIVÉE</Text>
                  <TouchableOpacity style={s.pickerBtn} onPress={() => showDatePicker('to')}>
                    <Ionicons name="time-outline" size={20} color={Colors.muted} style={s.pickerIcon} />
                    <Text style={s.pickerTxt}>{formattedTimeTo}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <View style={s.cardStack}>
              <Text style={s.labelUpper}><Ionicons name="people" color={Colors.primary} size={14} /> PLACES DISPONIBLES</Text>
              <View style={s.counterWrap}>
                <TouchableOpacity style={s.counterBtn} onPress={() => setSeats(s => Math.max(1, s - 1))}><Ionicons name="remove" size={24} color={Colors.text} /></TouchableOpacity>
                <View style={s.counterCenter}>
                  <Text style={s.counterNum}>{seats}</Text>
                  <Text style={s.counterSub}>place{seats > 1 ? 's' : ''}</Text>
                </View>
                <TouchableOpacity style={s.counterBtn} onPress={() => setSeats(s => Math.min(8, s + 1))}><Ionicons name="add" size={24} color={Colors.text} /></TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* ================= STEP 3: TARIF ================= */}
        {step === 3 && (
          <View>
            <Text style={s.h1}>Tarif & Préférences</Text>
            <Text style={s.subH1}>Fixez le prix par place et vos conditions.</Text>

            <View style={s.cardStack}>
              <Text style={s.labelUpper}><Ionicons name="cash" color={Colors.secondary} size={14} /> PRIX PAR PLACE</Text>
              <View style={s.inputIconWrap}>
                <TextInput 
                  style={[s.inputLarge, { paddingRight: 50 }]} 
                  placeholder="Ex: 4500" 
                  value={price} 
                  onChangeText={setPrice} 
                  keyboardType="number-pad" 
                  placeholderTextColor={Colors.muted} 
                />
                <Text style={s.currencyTxt}>CFA</Text>
              </View>

              {price.length > 0 && (
                <View style={s.revenueBox}>
                  <View>
                    <Text style={s.revenueTitle}>Revenus estimés</Text>
                    <Text style={s.revenueSub}>Pour {seats} places réservées</Text>
                  </View>
                  <Text style={s.revenueVal}>{(Number(price) * seats).toLocaleString('fr-FR')} CFA</Text>
                </View>
              )}
            </View>

            <View style={s.cardStack}>
              <Text style={s.labelUpper}><Ionicons name="options" color={Colors.secondary} size={14} /> RÈGLES DU TRAJET</Text>
              <View style={s.chipsWrap}>
                {PREF_LIST.map(p => {
                  const active = prefs.includes(p);
                  return (
                    <TouchableOpacity key={p} style={[s.chip, active && s.chipActive]} onPress={() => togglePref(p)}>
                      <Text style={[s.chipTxt, active && s.chipTxtActive]}>{p}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>
        )}

        {/* ================= STEP 4: CONFIRMATION ================= */}
        {step === 4 && (
          <View style={{ alignItems: 'center', paddingTop: 20 }}>
            <View style={s.checkCircle}>
              <Ionicons name="checkmark" size={50} color={Colors.primary} />
            </View>
            <Text style={[s.h1, { textAlign: 'center' }]}>Tout est prêt !</Text>
            <Text style={[s.subH1, { textAlign: 'center', marginBottom: 30 }]}>Votre trajet sera visible par des milliers de voyageurs dès sa publication.</Text>

            <View style={s.recapCard}>
              <View style={s.recapRow}>
                <View style={[s.recapIconWrap, { backgroundColor: Colors.primaryBg }]}><Ionicons name="git-branch" size={20} color={Colors.primary} /></View>
                <View style={{ flex: 1 }}>
                  <Text style={s.recapLabel}>Trajet</Text>
                  <Text style={s.recapVal}>{depart || 'Dakar'} → {arrivee || 'Thiès'}</Text>
                </View>
              </View>
              <View style={s.recapRow}>
                <View style={[s.recapIconWrap, { backgroundColor: Colors.primaryBg }]}><Ionicons name="calendar" size={20} color={Colors.primary} /></View>
                <View style={{ flex: 1 }}>
                  <Text style={s.recapLabel}>Date</Text>
                  <Text style={s.recapVal}>{formattedDate} à {formattedTimeFrom}</Text>
                </View>
              </View>
              <View style={s.recapRow}>
                <View style={[s.recapIconWrap, { backgroundColor: Colors.primaryBg }]}><Ionicons name="people" size={20} color={Colors.primary} /></View>
                <View style={{ flex: 1 }}>
                  <Text style={s.recapLabel}>Places</Text>
                  <Text style={s.recapVal}>{seats} disponibles</Text>
                </View>
              </View>
              <View style={[s.recapRow, { borderBottomWidth: 0 }]}>
                <View style={[s.recapIconWrap, { backgroundColor: Colors.primaryBg }]}><Ionicons name="cash" size={20} color={Colors.primary} /></View>
                <View style={{ flex: 1 }}>
                  <Text style={s.recapLabel}>Prix</Text>
                  <Text style={s.recapVal}>{price || '0'} CFA/place</Text>
                </View>
              </View>
            </View>
          </View>
        )}

      </ScrollView>

      {/* Footer CTA */}
      <View style={s.footer}>
        <TouchableOpacity activeOpacity={0.8} onPress={nextStep} disabled={isPublishing}>
          <LinearGradient colors={[Colors.primary, Colors.primaryDark]} style={s.submitBtn}>
            {isPublishing ? (
              <ActivityIndicator color="white" />
            ) : step === TOTAL ? (
              <><Ionicons name="paper-plane" size={20} color="white" /><Text style={s.submitTxt}> Publier le trajet</Text></>
            ) : (
              <><Text style={s.submitTxt}>Continuer </Text><Ionicons name="arrow-forward" size={20} color="white" /></>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Native Pickers */}
      {showPicker && (
        <DateTimePicker
          value={pickerTarget === 'date' ? date : pickerTarget === 'from' ? timeFrom : timeTo}
          mode={mode}
          is24Hour={true}
          display="default"
          onChange={onChangePicker}
        />
      )}
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.card, paddingTop: 52, paddingHorizontal: 20, paddingBottom: 16, flexDirection: 'row', alignItems: 'center', gap: 16, borderBottomWidth: 1, borderBottomColor: Colors.border, ...Shadows.sm },
  backBtn: { width: 44, height: 44, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center' },
  progressWrap: { flex: 1 },
  progressTextRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  stepTitle: { fontSize: 16, fontWeight: '700', color: Colors.text },
  stepCount: { fontSize: 16, fontWeight: '700', color: Colors.primary },
  progressBarBg: { height: 6, backgroundColor: Colors.borderLight, borderRadius: 3, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 3 },
  scroll: { flex: 1 },
  inner: { padding: 24, paddingBottom: 100 },
  h1: { fontSize: 26, fontWeight: '700', color: Colors.text, marginBottom: 8, letterSpacing: -0.5 },
  subH1: { fontSize: 16, color: Colors.mutedDark, fontWeight: '500', marginBottom: 24 },
  
  card: { flexDirection: 'row', backgroundColor: Colors.card, padding: 20, borderRadius: Radius.xl, ...Shadows.sm, borderWidth: 1, borderColor: 'rgba(0,0,0,0.02)', position: 'relative', marginBottom: 20 },
  routeDeco: { width: 20, alignItems: 'center', marginTop: 38, marginBottom: 20, marginRight: 16 },
  dot: { width: 12, height: 12, borderRadius: 6 },
  line: { flex: 1, width: 2, backgroundColor: Colors.borderDark, marginVertical: 4 },
  routeInputs: { flex: 1 },
  formGroup: { marginBottom: 4 },
  label: { fontSize: 14, fontWeight: '600', color: Colors.text, marginBottom: 8 },
  input: { borderBottomWidth: 1.5, borderBottomColor: Colors.border, paddingVertical: 10, fontSize: 16, color: Colors.text, fontWeight: '500' },
  swapBtn: { position: 'absolute', left: -35, top: '48%', width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.card, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: Colors.border, ...Shadows.sm },
  infoBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f9ff', padding: 16, borderRadius: Radius.xl, borderWidth: 1.5, borderColor: '#bae6fd', borderStyle: 'dashed' },
  infoIconWrap: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#e0f2fe', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  infoBannerTitle: { fontSize: 15, fontWeight: '700', color: '#0369a1', marginBottom: 2 },
  infoBannerSub: { fontSize: 13, color: '#0284c7', fontWeight: '600' },
  infoBannerBtn: { paddingHorizontal: 14, paddingVertical: 8, backgroundColor: Colors.card, borderRadius: 10, borderWidth: 1, borderColor: '#bae6fd', ...Shadows.sm },
  infoBannerBtnTxt: { color: '#0ea5e9', fontWeight: '700', fontSize: 14 },

  cardStack: { backgroundColor: Colors.card, borderRadius: Radius.xl, padding: 20, ...Shadows.sm, borderWidth: 1, borderColor: 'rgba(0,0,0,0.02)', marginBottom: 20 },
  labelUpper: { fontSize: 12, fontWeight: '700', color: Colors.mutedDark, letterSpacing: 0.5, marginBottom: 12 },
  pickerBtn: { position: 'relative', borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.lg, padding: 16, backgroundColor: Colors.background, flexDirection: 'row', alignItems: 'center' },
  pickerIcon: { position: 'absolute', left: 16 },
  pickerTxt: { fontSize: 16, fontWeight: '600', color: Colors.text, marginLeft: 32 },
  counterWrap: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.background, borderRadius: Radius.xl, padding: 16 },
  counterBtn: { width: 56, height: 56, borderRadius: 16, backgroundColor: Colors.card, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: Colors.border, ...Shadows.sm },
  counterCenter: { alignItems: 'center' },
  counterNum: { fontSize: 40, fontWeight: '700', color: Colors.primary, lineHeight: 48 },
  counterSub: { fontSize: 14, fontWeight: '600', color: Colors.mutedDark },
  inputLarge: { borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.lg, padding: 16, fontSize: 20, fontWeight: '700', color: Colors.text, backgroundColor: Colors.background },
  inputIconWrap: { position: 'relative' },
  currencyTxt: { position: 'absolute', right: 16, top: 18, fontSize: 16, fontWeight: '700', color: Colors.mutedDark },
  revenueBox: { marginTop: 16, backgroundColor: '#ecfdf5', borderRadius: Radius.lg, padding: 16, borderWidth: 1, borderColor: '#a7f3d0', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  revenueTitle: { fontSize: 14, fontWeight: '700', color: '#065f46' },
  revenueSub: { fontSize: 12, fontWeight: '600', color: Colors.secondary, marginTop: 2 },
  revenueVal: { fontSize: 18, fontWeight: '700', color: '#047857' },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 30, backgroundColor: Colors.card, borderWidth: 1.5, borderColor: Colors.border },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary, ...Shadows.orange },
  chipTxt: { fontSize: 15, fontWeight: '600', color: Colors.mutedDark },
  chipTxtActive: { color: 'white' },

  checkCircle: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#dcfce7', justifyContent: 'center', alignItems: 'center', marginBottom: 20, ...Shadows.md },
  recapCard: { width: '100%', backgroundColor: Colors.card, borderRadius: Radius.xl, paddingHorizontal: 20, paddingVertical: 8, borderWidth: 1, borderColor: 'rgba(0,0,0,0.02)', ...Shadows.md },
  recapRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  recapIconWrap: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  recapLabel: { fontSize: 13, color: Colors.mutedDark, fontWeight: '600', marginBottom: 2 },
  recapVal: { fontSize: 16, color: Colors.text, fontWeight: '700' },

  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingTop: 10, backgroundColor: 'rgba(253,251,247,0.9)' },
  submitBtn: { flexDirection: 'row', padding: 18, borderRadius: Radius.xl, alignItems: 'center', justifyContent: 'center', ...Shadows.orangeLg },
  submitTxt: { color: 'white', fontSize: 16, fontWeight: '700' },
});
