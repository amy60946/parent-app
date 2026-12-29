import React, { useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Alert, Animated, Easing, Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { FlatList, ScrollView, usePageScroll } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import DraggableFlatList, { ScaleDecorator, RenderItemParams } from 'react-native-draggable-flatlist';
import ReanimatedSwipeable, { SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';
import { colors, radius, glass, shadow, PAGE_TOP } from '../theme';
import { Avatar, DifficultyBadge } from '../components/ui';
import { declinedCount } from '../lib/declined';
import { useStore, taskOccursOn, completionKey, Task, CompletionStatus } from '../store';
import { DAY_SHORT, addDays, formatTR, fromISO, monthYear, startOfWeek, toISO, todayISO } from '../dates';
import { SuggestionCounts, countSuggestions, onSuggestionsChange, pendingSuggestions, suggestionsLabel } from '../lib/clinic';
import NotificationBell from '../components/NotificationBell';
import { TaskDayPart, dayPartLabel, taskDayPartOf } from '../data/dayParts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { familyAge, usePlan } from '../lib/plan';
import { useRecommendInputs } from '../lib/recommend';
import { useParentTasks, doneKey, ParentAssign, Member } from '../parentTasks';
import { difficultyMeta } from '../theme';
import { COLUMN } from '../components/Column';
import { useTabBarScroll } from '../lib/tabBarScroll';
import { tick, tap } from '../lib/haptics';
import { declineReasonText, useDeclineReasons } from '../lib/declineReasons';
import { useReduceMotion } from '../lib/motion';
import { useToday } from '../lib/useToday';
import { followDay } from '../lib/dayClock';
import { rowProps } from '../components/RowTarget';

const HINT_KEY = 'hint-plus-longpress-v2';
const NEW_REWARD_KEY = 'hint-reward-new';

type PartFilter = 'all' | TaskDayPart | 'any';
const partOf = (t: Task) => t.dayPart ?? (t.reminder ? taskDayPartOf(t.reminder) : undefined);

const WEEK_RANGE = 52; // bugünden ±52 hafta

type DayItem = { task: Task; assigns: Task['assignments']; parents: ParentAssign[] }; // parents: ebeveyn atamaları (akislar.md 18)

export default function TasksScreen({ navigation, route }: any) {
  // Hafta şeridi sayfa genişliği = ekran sütunu (iPad'de en çok COLUMN; Column.tsx). Döndürünce ölçülür, seçili hafta korunur.
  const win = useWindowDimensions().width;
  const [width, setWidth] = useState(Math.min(win, COLUMN));
  // Yüzen sekme çubuğu: liste kaydırınca küçülür; + düğmesi ve menüsü çubuğun üstünde durur
  const bar = useTabBarScroll();
  const { tasks, children, completions, reorderTasks, deleteTask, familyId, parent } = useStore();
  const pt = useParentTasks();
  // Ebeveyn kendini her zaman görür (görevi olmasa da): kendine görev atayabileceğini fark etsin (kullanıcı geri bildirimi 27 Ekim 2026)
  const showMe = pt.ready && !!pt.me;
  const plan = usePlan(familyAge(children), useRecommendInputs(children.map((c) => c.id))); // tanışma yanıtlarına göre rutin sırası, çocukların yaşına uyan sürüm (lib/plan.ts)
  // Uzmandan bekleyen öneri varsa üstte kısa bant. Sayım ve metin Bugün ekranıyla aynı (lib/clinic countSuggestions; kullanıcı isteği
  // 3 Kasım 2026: önceden değişiklik önerileri de "görev önerisi" sayılıyordu). Ekran açıkken de canlı güncellenir.
  const [suggested, setSuggested] = useState<SuggestionCounts>({ tasks: 0, changes: 0 });
  const loadSuggested = React.useCallback(() => {
    if (!familyId) return;
    pendingSuggestions(familyId).then((l) => setSuggested(countSuggestions(l))).catch(() => setSuggested({ tasks: 0, changes: 0 }));
  }, [familyId]);
  useFocusEffect(loadSuggested);
  React.useEffect(() => (familyId ? onSuggestionsChange(familyId, loadSuggested) : undefined), [familyId, loadSuggested]);
  const suggestedText = suggestionsLabel(suggested);
  const today = useToday();
  const [selected, setSelected] = useState(today);
  // Gece yarısı: "bugün"e bakan kişi yeni güne geçer, başka bir güne bakan orada kalır
  const shownDay = useRef(today);
  React.useEffect(() => {
    const before = shownDay.current;
    shownDay.current = today;
    if (before !== today) setSelected((s) => followDay(s, before, today));
  }, [today]);
  // Oyunda "Yapamam" denen adımın nedeni (yalnız seçili günde "Yapamadı" varken okunur)
  const declinedAny = useMemo(() => declinedCount(completions, selected) > 0, [completions, selected]);
  const reasons = useDeclineReasons(familyId, selected, declinedAny, completions);
  const [declinedOnly, setDeclinedOnly] = useState(false);
  const [childFilter, setChildFilter] = useState<string | 'all'>('all');
  // Ben › Bugünün ilerlemesi / Senin görevlerin: kişi ve gün süzgeciyle açılır ('me' = ebeveynin kendisi)
  // reset: yeni adım eklendi (TaskDetails): o gün süzgeçsiz açılır, yeni adım kişi ya da günün bölümü süzgecinde gizli kalmaz
  const [part, setPart] = useState<PartFilter>('all');
  React.useEffect(() => {
    const p = route?.params as { filter?: string; date?: string; reset?: boolean } | undefined;
    if (!p?.filter && !p?.date) return;
    const openDeclined = p.filter === 'declined';
    setDeclinedOnly(openDeclined);
    if (p.reset || openDeclined) { setChildFilter('all'); setPart('all'); }
    if (p.filter && !openDeclined) setChildFilter(p.filter);
    if (p.date) setSelected(p.date);
    navigation.setParams({ filter: undefined, date: undefined, reset: undefined });
  }, [route?.params?.filter, route?.params?.date]); // eslint-disable-line react-hooks/exhaustive-deps
  // + düğmesi: kısa bas → görev oluştur; basılı tut → "Ödül" ve "Davranış kaydı" düğmeleri (ilk seferde ipucu)
  const [dial, setDial] = useState<'menu' | null>(null);
  const [hint, setHint] = useState(false);
  const [newReward, setNewReward] = useState(false);
  React.useEffect(() => {
    AsyncStorage.getItem(HINT_KEY).then((v) => setHint(!v)).catch(() => {});
    AsyncStorage.getItem(NEW_REWARD_KEY).then((v) => setNewReward(!v)).catch(() => {});
  }, []);
  const seenHint = () => { setHint(false); AsyncStorage.setItem(HINT_KEY, '1').catch(() => {}); };
  const seenNewReward = () => { setNewReward(false); AsyncStorage.setItem(NEW_REWARD_KEY, '1').catch(() => {}); };
  const go = (screen: string, params?: object) => { setDial(null); navigation.navigate(screen, params); };
  const listRef = useRef<FlatList>(null);

  const thisWeek = toISO(startOfWeek(fromISO(today))); // hafta dönünce şerit ve sıra birlikte yenilenir
  const weeks = useMemo(() => {
    const base = fromISO(thisWeek);
    return Array.from({ length: WEEK_RANGE * 2 + 1 }, (_, i) => addDays(base, (i - WEEK_RANGE) * 7));
  }, [thisWeek]);

  // Genişlik değişince (iPad döndürme) seçili günün haftasına yeniden hizala
  const weekIndex = useMemo(() => {
    const base = fromISO(thisWeek).getTime();
    return WEEK_RANGE + Math.round((startOfWeek(fromISO(selected)).getTime() - base) / (7 * 864e5));
  }, [selected, thisWeek]);
  const firstLayout = useRef(true);
  React.useEffect(() => {
    if (firstLayout.current) { firstLayout.current = false; return; }
    const i = Math.max(0, Math.min(weeks.length - 1, weekIndex));
    requestAnimationFrame(() => listRef.current?.scrollToOffset({ offset: i * width, animated: false }));
  }, [width]); // eslint-disable-line react-hooks/exhaustive-deps
  // Gün dışarıdan değişince (yeni adımın ilk günü, Ben › kısa yol) şerit o haftaya kayar
  React.useEffect(() => {
    const i = Math.max(0, Math.min(weeks.length - 1, weekIndex));
    requestAnimationFrame(() => listRef.current?.scrollToOffset({ offset: i * width, animated: true }));
  }, [weekIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  // tasks zaten sıra değerine göre dizili geliyor
  // Günün (ve kişi süzgecinin) adımları; günün bölümü süzgeci bunun üstüne uygulanır
  const dayAll = useMemo<DayItem[]>(() => {
    return tasks
      .filter((t) => taskOccursOn(t, selected))
      .map((t) => ({
        task: t,
        assigns: childFilter === 'me' ? [] : t.assignments.filter((a) => childFilter === 'all' || a.childId === childFilter),
        // "Ben" süzgecinde yalnız bana atananlar; çocuk süzgecinde ebeveyn satırı yok
        parents: (pt.assigns[t.id] ?? []).filter((x) => childFilter === 'all' || (childFilter === 'me' && x.userId === pt.me)),
      }))
      .filter((x) => x.assigns.length > 0 || x.parents.length > 0);
  }, [tasks, selected, childFilter, pt.assigns, pt.me]);
  // Günün bölümü olmayan adım yoksa o süzgeç görünmez (kullanıcı kararı 7 Aralık 2026); böyle bir adım eklenince kendiliğinden gelir
  const hasAnyPart = useMemo(() => dayAll.some((x) => !partOf(x.task)), [dayAll]);
  React.useEffect(() => { if (part === 'any' && !hasAnyPart) setPart('all'); }, [part, hasAnyPart]);
  const partTasks = useMemo<DayItem[]>(() =>
    dayAll.filter((x) => part === 'all' || (part === 'any' ? !partOf(x.task) : partOf(x.task) === part)), [dayAll, part]);
  // "Yapılamayan": sayı da liste de aynı süzgeçlerden geçer (kişi ve günün bölümü); sayıp listede göstermemek olmaz
  const declinedTasks = useMemo<DayItem[]>(() => partTasks.map(({ task, assigns }) => ({
    task, parents: [],
    assigns: assigns.filter((a) => completions[completionKey(task.id, a.childId, selected)] === 'declined'),
  })).filter((x) => x.assigns.length > 0), [partTasks, completions, selected]);
  const declined = declinedTasks.reduce((n, x) => n + x.assigns.length, 0);
  const showDeclined = declinedOnly && declined > 0;
  const dayTasks = showDeclined ? declinedTasks : partTasks;

  // Üst süzgeçler (hafta şeridi, günün bölümü, kişi) kaydırınca gizlenir, yukarı kaydırınca geri gelir (kullanıcı isteği 3 Kasım 2026;
  // "quick return" deseni). Süzgeçler listenin üstünde ayrı katmanda durur, liste aynı yükseklikte boşlukla başlar: gizlenip
  // açılmak listeyi yeniden ölçtürmez, hareket yerel sürücüde akar. Başlık hep görünür; gizliyken seçili gün başlıkta yazar.
  const [filtersH, setFiltersH] = useState(0);
  const page = usePageScroll({ flex: 1 }, { paddingHorizontal: 20, paddingTop: filtersH + 4, paddingBottom: bar.contentInsetBottom + 80 });
  const [collapsed, setCollapsed] = useState(false);
  const shift = useRef(new Animated.Value(0)).current; // 0 açık, 1 gizli
  const lastY = useRef(0);
  const collapsedRef = useRef(false);
  const reduce = useReduceMotion(); // "Hareketi azalt": süzgeç şeridi kaymadan yer değiştirir
  const reduceRef = useRef(reduce); reduceRef.current = reduce;
  const setFilters = React.useCallback((hide: boolean) => {
    if (collapsedRef.current === hide) return;
    collapsedRef.current = hide;
    setCollapsed(hide);
    Animated.timing(shift, { toValue: hide ? 1 : 0, duration: reduceRef.current ? 0 : 220, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [shift]);
  const onScrollY = React.useCallback((y: number) => {
    const dy = y - lastY.current;
    lastY.current = y;
    if (y < filtersH * 0.6) return setFilters(false); // başa yakın: hep açık (kısa listede titreme olmaz)
    if (dy > 6) setFilters(true);
    else if (dy < -6) setFilters(false);
  }, [filtersH, setFilters]);
  const onListScroll = React.useCallback((y: number) => { onScrollY(y); bar.onOffset(y); }, [onScrollY, bar.onOffset]);
  // Gün ya da süzgeç değişince süzgeçler görünür
  React.useEffect(() => { setFilters(false); }, [selected, childFilter, part, showDeclined, setFilters]);

  const edit = (t: Task) => navigation.navigate('TaskDetails', { taskId: t.id });

  const confirmDelete = (t: Task, close: () => void) => {
    Alert.alert(
      'Adım silinsin mi?',
      t.recurring ? 'Bu tekrarlayan adım tüm günlerden silinir.' : 'Bu işlem geri alınamaz.',
      [
        { text: 'Vazgeç', style: 'cancel', onPress: close },
        { text: 'Sil', style: 'destructive', onPress: () => deleteTask(t.id) },
      ],
      { cancelable: true, onDismiss: close },
    );
  };

  // Sürükleyemeyen için: ekran okuyucunun eylem listesinden, web'de ok tuşlarıyla bir sıra yukarı / aşağı
  const move = (id: string, by: -1 | 1) => {
    const ids = dayTasks.map((x) => x.task.id);
    const i = ids.indexOf(id), j = i + by;
    if (i < 0 || j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    tick();
    reorderTasks(ids);
    AccessibilityInfo.announceForAccessibility(`${j + 1}. sıraya taşındı`);
  };
  const renderItem = ({ item, drag, isActive }: RenderItemParams<DayItem>) => (
    <ScaleDecorator activeScale={1.03}>
      <TaskRow
        item={item}
        date={selected}
        kids={children}
        completions={completions}
        reasons={reasons}
        members={pt.members}
        me={pt.me}
        done={pt.done}
        onDone={(on) => pt.markDone(item.task.id, selected, on)}
        active={isActive}
        onDrag={drag}
        onMove={(by) => move(item.task.id, by)}
        onEdit={() => edit(item.task)}
        onDelete={(close) => confirmDelete(item.task, close)}
      />
    </ScaleDecorator>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']} onLayout={(e) => { const w = Math.round(e.nativeEvent.layout.width); if (w && w !== width) setWidth(w); }}>
      <View style={[styles.header, { flexDirection: 'row', alignItems: 'center' }]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Rutinler</Text>
          <Text style={styles.month}>{collapsed ? formatTR(selected) : monthYear(fromISO(selected))}</Text>
        </View>
        <NotificationBell />
      </View>
      {!!suggestedText && (
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('Uzmanım')} style={styles.suggest} accessibilityLabel="Uzman önerilerini gör">
          <Ionicons name="briefcase-outline" size={16} color={colors.ink} />
          <Text style={{ flex: 1, fontSize: 13, color: colors.text, fontWeight: '600' }}>Uzmanından {suggestedText}</Text>
          <Ionicons name="chevron-forward" size={14} color={colors.link} />
        </Pressable>
      )}

      <View style={{ flex: 1, overflow: 'hidden' }}>
      <Animated.View
        onLayout={(e) => { const h = Math.round(e.nativeEvent.layout.height); if (h !== filtersH) setFiltersH(h); }}
        pointerEvents={collapsed ? 'none' : 'auto'}
        style={[styles.filters, {
          transform: [{ translateY: shift.interpolate({ inputRange: [0, 1], outputRange: [0, -Math.max(filtersH, 1)] }) }],
        }]}>
      <FlatList keyboardShouldPersistTaps="handled"
        ref={listRef}
        data={weeks}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(w) => toISO(w)}
        initialScrollIndex={WEEK_RANGE}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        style={{ flexGrow: 0, flexShrink: 0 }}
        renderItem={({ item: weekStart }) => (
          <View style={{ width, flexDirection: 'row', paddingHorizontal: 12 }}>
            {Array.from({ length: 7 }, (_, i) => {
              const d = addDays(weekStart, i);
              const iso = toISO(d);
              const isSel = iso === selected;
              const isToday = iso === today;
              return (
                <Pressable accessibilityRole="button" accessibilityLabel={`${formatTR(iso)}${isToday ? ', bugün' : ''}`} {...stateProps({ selected: isSel })} key={iso} style={styles.dayCell} onPress={() => { if (selected !== iso) { tick(); setDeclinedOnly(false); setSelected(iso); } }}>
                  <Text style={styles.dayName}>{DAY_SHORT[i]}</Text>
                  <View
                    style={[
                      styles.dayNum,
                      isToday && !isSel && { backgroundColor: colors.inset },
                      isSel && { backgroundColor: colors.sel },
                    ]}
                  >
                    <Text style={{ fontSize: 15, fontWeight: isSel || isToday ? '700' : '500', color: isSel ? colors.onSel : colors.text }}>
                      {d.getDate()}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      />

      {/* Günün bölümüne göre hızlı süzgeç */}
      <View style={styles.parts}>
        {(['all', 'morning', 'noon', 'evening', 'any'] as PartFilter[]).filter((p) => p !== 'any' || hasAnyPart).map((p) => {
          const on = part === p;
          const label = p === 'all' ? 'Tüm gün' : p === 'any' ? 'Serbest' : dayPartLabel[p];
          return (
            <Pressable key={p} onPress={() => { if (!on) tick(); setPart(p); }} style={[styles.part, on && styles.partOn]}
              accessibilityRole="button" {...stateProps({ selected: on })}>
              <Text numberOfLines={1} style={{ fontSize: 12, fontWeight: '600', color: on ? colors.text : colors.muted }}>{label}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={{ height: 50, justifyContent: 'center', marginTop: 4 }}>
        <ScrollView keyboardShouldPersistTaps="handled" horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 8, alignItems: 'center' }}>
          <Chip label="Herkes" active={childFilter === 'all'} onPress={() => setChildFilter('all')} />
          {/* Aile üyesi (ben) önce, çocuklar ardından (geri bildirim 28 Ekim) */}
          {showMe && <Chip label="Ben" avatar={parent.avatar} active={childFilter === 'me'} onPress={() => setChildFilter('me')} />}
          {children.map((c) => (
            <Chip key={c.id} label={c.name} avatar={c.avatar} active={childFilter === c.id} onPress={() => setChildFilter(c.id)} />
          ))}
        </ScrollView>
      </View>
      {declined > 0 && (
        <View style={{ flexDirection: 'row', paddingHorizontal: 20, gap: 8, paddingVertical: 4 }}>
          <Chip label="Tüm adımlar" active={!showDeclined} onPress={() => setDeclinedOnly(false)} />
          <Chip label={`Yapılamayan (${declined})`} active={showDeclined} onPress={() => setDeclinedOnly(true)} />
        </View>
      )}
      </Animated.View>

      <DraggableFlatList
        data={dayTasks}
        keyExtractor={(x) => x.task.id}
        renderItem={renderItem}
        onDragEnd={({ data }) => reorderTasks(data.map((x) => x.task.id))}
        activationDistance={12}
        containerStyle={page.style}
        contentContainerStyle={page.contentContainerStyle}
        onScrollOffsetChange={onListScroll}
        scrollEventThrottle={16}
        ListHeaderComponent={
          dayTasks.length > 0 ? (
            <View>
            <View style={styles.hint}>
              <Ionicons name="reorder-three" size={16} color={colors.muted} />
              <Text style={styles.hintText}>Sıralamak için basılı tut ve sürükle</Text>
              <Ionicons name="arrow-back" size={13} color={colors.muted} style={{ marginLeft: 8 }} />
              <Text style={styles.hintText}>Silmek için sola kaydır</Text>
            </View>
            {/* İlk seferde: listenin içinde durur, adım kartlarının üstünü örtmez */}
            {hint && !dial && (
              <Pressable accessibilityRole="button" style={styles.hintBubble} onPress={seenHint} accessibilityLabel="Ödül ve davranış kaydı için artı düğmesini basılı tut. İpucunu kapat">
                <Text style={{ flex: 1, fontSize: 12, color: colors.text }}>Ödül ve davranış kaydı için + düğmesini basılı tut</Text>
                <Ionicons name="close" size={14} color={colors.muted} />
              </Pressable>
            )}
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          childFilter === 'me' ? (
            <View style={{ alignItems: 'center', gap: 6, marginTop: 40, paddingHorizontal: 12 }}>
              <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text }}>Bu gün sana atanmış adım yok</Text>
              <Text style={{ fontSize: 13, color: colors.muted, textAlign: 'center' }}>
                Bir adımı açıp Ebeveynler bölümünden kendine de atayabilirsin. "Yaptım" dedikçe Güneş Taşı kazanır, çocuğuna oyunda hediye gönderirsin.
              </Text>
            </View>
          ) : tasks.length === 0 ? (
            // Ailenin hiç görevi yok: hazır rutinle başlamak tek dokunuş (kullanıcı isteği 27 Ekim 2026)
            <View style={styles.starter}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text }}>Bir rutinle başla</Text>
              <Text style={{ fontSize: 13, color: colors.muted }}>Birkaç adımı tek seferde ekle, sonra dilediğin gibi düzenle.</Text>
              {plan.routines.slice(0, 3).map((r) => (
                <Pressable key={r.id} onPress={() => navigation.navigate('Routine', { id: r.id, date: selected })}
                  style={[styles.starterRow, { backgroundColor: colors.inset }]} accessibilityRole="button">
                  <Ionicons name={r.icon} size={20} color={colors.ink} />
                  <Text style={{ flex: 1, fontSize: 14, fontWeight: '600', color: colors.text }}>{r.title}</Text>
                  {plan.recommended === r.id && <Text style={styles.forYou}>Sana önerilen</Text>}
                  <Ionicons name="chevron-forward" size={16} color={colors.ink} />
                </Pressable>
              ))}
              <Text style={{ fontSize: 12, color: colors.muted, textAlign: 'center' }}>Ya da sağ alttaki + ile tek adım ekle.</Text>
            </View>
          ) : (
            <Text style={{ color: colors.muted, textAlign: 'center', marginTop: 48 }}>
              Bu gün için adım yok.{'\n'}Sağ alttaki + ile rutin ya da adım ekle.
            </Text>
          )
        }
      />
      </View>

      {dial && <Pressable accessibilityRole="button" style={[StyleSheet.absoluteFill, { backgroundColor: colors.bg, opacity: 0.7 }]} onPress={() => setDial(null)} accessibilityLabel="Kapat" />}
      {dial === 'menu' && (
        <View style={[styles.dial, { bottom: bar.barSpace + 88 }]}>
          {newReward && (
            <Pressable accessibilityRole="button" onPress={seenNewReward} style={styles.newTip} accessibilityLabel="İpucunu kapat">
              <Text style={{ fontSize: 12, fontWeight: '700', color: colors.onInk }}>Yeni: Ödüller</Text>
              <Text style={{ fontSize: 12, color: colors.onInk, opacity: 0.8 }}>Adımlardan Güneş Taşı kazanılır; ödülü sen belirlersin.</Text>
            </Pressable>
          )}
          <Pressable accessibilityRole="button" style={styles.dialItem} accessibilityLabel="Ödüller ve Güneş Taşı"
            onPress={() => { seenNewReward(); go('Rewards', childFilter !== 'all' ? { childId: childFilter } : undefined); }}>
            <Text style={styles.dialLabel}>Ödül</Text>
            <View style={styles.dialIcon}><Ionicons name="gift-outline" size={20} color={colors.ink} /></View>
          </Pressable>
          <Pressable accessibilityRole="button" style={styles.dialItem} accessibilityLabel="Davranış kaydı ekle"
            onPress={() => go('Abc', { new: true })}>
            <Text style={styles.dialLabel}>Davranış kaydı</Text>
            <View style={styles.dialIcon}><Ionicons name="document-text-outline" size={20} color={colors.ink} /></View>
          </Pressable>
        </View>
      )}
      <Pressable accessibilityRole="button"
        style={[styles.fab, { bottom: bar.barSpace + 16 }]}
        accessibilityLabel="Rutin ekle. Ödül ve davranış kaydı için basılı tut."
        onPress={() => { if (dial) setDial(null); else { tap(); navigation.navigate('CreateTask', { date: selected }); } }}
        onLongPress={() => { setDial('menu'); seenHint(); }}
        delayLongPress={350}
      >
        <Ionicons name={dial ? 'close' : 'add'} size={32} color={colors.onCta} />
      </Pressable>
    </SafeAreaView>
  );
}

const statusMeta: Record<CompletionStatus, { label: string; bg: string; fg: string; icon: keyof typeof Ionicons.glyphMap }> = {
  pending: { label: 'Onay bekliyor', bg: colors.medium.bg, fg: colors.medium.fg, icon: 'time-outline' },
  approved: { label: 'Tamamlandı', bg: colors.easy.bg, fg: colors.easy.fg, icon: 'checkmark-circle' },
  declined: { label: 'Yapamadı', bg: colors.dangerBg, fg: colors.danger, icon: 'remove-circle-outline' },
  rejected: { label: 'Reddedildi', bg: colors.hard.bg, fg: colors.hard.fg, icon: 'close-circle-outline' },
  retry: { label: 'Tekrar denesin', bg: colors.medium.bg, fg: colors.medium.fg, icon: 'refresh' },
};

// Web: tutamaç odaktayken yukarı / aşağı ok (react-native-web ekran okuyucu eylemlerini bilmez)
const arrowKeys = (onMove: (by: -1 | 1) => void): object => (Platform.OS !== 'web' ? {} : {
  onKeyDown: (e: { key: string; preventDefault: () => void }) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    onMove(e.key === 'ArrowUp' ? -1 : 1);
  },
});

function TaskRow({ item, date, kids, completions, reasons, members, me, done, onDone, active, onDrag, onMove, onEdit, onDelete }: {
  item: DayItem; date: string; kids: ReturnType<typeof useStore>['children'];
  completions: ReturnType<typeof useStore>['completions']; reasons: Record<string, string>; members: Member[]; me: string | null;
  done: Record<string, true>; onDone: (on: boolean) => void; active: boolean;
  onDrag: () => void; onMove: (by: -1 | 1) => void; onEdit: () => void; onDelete: (close: () => void) => void;
}) {
  const swipe = useRef<SwipeableMethods>(null);
  const t = item.task;
  const first = item.assigns[0];
  const myPart = item.parents.find((x) => x.userId === me);
  const myDone = !!me && !!done[doneKey(t.id, me, date)];
  // Ebeveyn kendi görevini bir hafta geriye kadar işaretler (sunucu kuralı)
  const markable = date <= addDaysISO(todayISO(), 1) && date >= addDaysISO(todayISO(), -7);
  // Çocuk tarafındaki durum (çocuk uygulaması işaretler; ebeveyn İnceleme'den onaylar)
  const statuses = item.assigns
    .map((a) => completions[completionKey(t.id, a.childId, date)])
    .filter(Boolean) as CompletionStatus[];
  // Yalnız ebeveyne atanan görevde çocuk durumu yok (boş liste "hepsi onaylı" sayılmasın)
  const status: CompletionStatus | undefined = item.assigns.length === 0 ? undefined
    : statuses.includes('pending') ? 'pending'
      : statuses.includes('retry') ? 'retry'
      : statuses.length === item.assigns.length && statuses.every((x) => x === 'approved') ? 'approved'
      : statuses.includes('rejected') ? 'rejected'
      : statuses.includes('declined') ? 'declined' : undefined;
  // "Yapamadı" yanında çocuğun oyunda seçtiği neden ("Yapamadı · zor geldi"); birden çok çocukta ilk nedeni olan
  const reason = status === 'declined'
    ? item.assigns.map((a) => declineReasonText(reasons[`${t.id}|${a.childId}`])).find(Boolean) ?? null : null;

  return (
    <View style={{ marginBottom: 14 }}>
      <ReanimatedSwipeable
        ref={swipe}
        containerStyle={{ borderRadius: styles.row.borderRadius }}
        friction={1.5}
        rightThreshold={40}
        overshootRight={false}
        enabled={!active}
        renderRightActions={() => (
          <Pressable accessibilityRole="button"
            onPress={() => onDelete(() => swipe.current?.close())}
            accessibilityLabel={`Adımı sil: ${t.title}`}
            style={styles.deleteAction}
          >
            <Ionicons name="trash-outline" size={22} color={colors.white} />
            <Text style={{ color: colors.white, fontSize: 12, fontWeight: '700', marginTop: 2 }}>Sil</Text>
          </Pressable>
        )}
      >
        {/* Satıra dokunmak düzenleme açmaz (kaydırırken yanlışlıkla açılıyordu); yalnız düzenle tuşu açar */}
        <Pressable {...rowProps}
          onLongPress={onDrag}
          delayLongPress={250}
          disabled={active}
          style={[styles.row, active && styles.rowActive]}
        >
          <Pressable accessibilityRole="button" onPressIn={onDrag} hitSlop={10}
            accessibilityActions={[{ name: 'yukari', label: 'Yukarı taşı' }, { name: 'asagi', label: 'Aşağı taşı' }]}
            onAccessibilityAction={(e) => onMove(e.nativeEvent.actionName === 'yukari' ? -1 : 1)}
            {...arrowKeys(onMove)} accessibilityLabel={`Sırayı değiştirmek için sürükle: ${t.title}`} style={styles.handle}>
            <Ionicons name="reorder-three" size={24} color={colors.faint} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text numberOfLines={2} style={styles.rowTitle}>{t.title}</Text>
            </View>
            {!!t.description && <Text numberOfLines={1} style={styles.rowDesc}>{t.description}</Text>}
            <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
              {first ? <DifficultyBadge d={first.difficulty} coins={first.coins} /> : item.parents[0] && <StoneBadge d={item.parents[0].difficulty} />}
              {t.recurring && <Ionicons name="repeat" size={13} color={colors.muted} />}
              {t.reminder && (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                  <Ionicons name="alarm-outline" size={12} color={colors.muted} />
                  <Text style={styles.meta}>{t.reminder}</Text>
                </View>
              )}
              {status && (
                <View style={[styles.status, { backgroundColor: statusMeta[status].bg }]}>
                  <Ionicons name={statusMeta[status].icon} size={12} color={statusMeta[status].fg} />
                  <Text style={{ fontSize: 11, fontWeight: '600', color: statusMeta[status].fg }}>{statusMeta[status].label}{reason ? ` · ${reason}` : ''}</Text>
                </View>
              )}
            </View>
          </View>
          <View style={{ flexDirection: 'row' }}>
            {[
              // Ebeveynler önce, çocuklar ardından (Görevler'deki süzgeç sırasıyla aynı)
              ...item.parents.map((x) => ({ key: x.userId, avatar: members.find((m) => m.id === x.userId)?.avatar, ok: !!done[doneKey(t.id, x.userId, date)] })),
              ...item.assigns.map((a) => ({ key: a.childId, avatar: kids.find((k) => k.id === a.childId)?.avatar, ok: false })),
            ].filter((x) => x.avatar).slice(0, 4).map((x, i) => (
              <View key={x.key} style={{ marginLeft: i === 0 ? 0 : -10 }}>
                <Avatar id={x.avatar!} size={28} />
                {x.ok && <View style={styles.doneDot}><Ionicons name="checkmark" size={9} color={colors.white} /></View>}
              </View>
            ))}
          </View>
          {myPart && (
            <Pressable needsOffscreenAlphaCompositing onPress={() => { if (markable) { tap(); onDone(!myDone); } }} disabled={!markable} hitSlop={8}
              accessibilityRole="checkbox" {...stateProps({ checked: myDone, disabled: !markable })}
              accessibilityLabel={`${myDone ? 'Yaptım işaretini kaldır' : 'Yaptım'}: ${t.title}`}
              style={[styles.myDone, myDone && styles.myDoneOn, !markable && { opacity: 0.35 }]}>
              <Ionicons name="checkmark" size={18} color={myDone ? colors.white : colors.faint} />
            </Pressable>
          )}
          <Pressable accessibilityRole="button" onPress={onEdit} hitSlop={8} accessibilityLabel={`Adımı düzenle: ${t.title}`} style={styles.editBtn}>
            <Ionicons name="create-outline" size={18} color={colors.ink} />
          </Pressable>
        </Pressable>
      </ReanimatedSwipeable>
    </View>
  );
}

// Ebeveyn görevinde ödül: zorluğa göre Güneş Taşı (kolay 1 / orta 2 / zor 3)
const STONE_BY: Record<string, number> = { easy: 1, medium: 2, hard: 3 };
function StoneBadge({ d }: { d: ParentAssign['difficulty'] }) {
  const c = d === 'easy' ? colors.easy : d === 'medium' ? colors.medium : colors.hard;
  return (
    <View style={[styles.status, { backgroundColor: c.bg }]}>
      <Text style={{ fontSize: 11, fontWeight: '600', color: c.fg }} accessibilityLabel={`${difficultyMeta[d].label}, ${STONE_BY[d]} Güneş Taşı`}>
        {difficultyMeta[d].label} · {STONE_BY[d]} <Ionicons name="sunny" size={11} color={colors.gold} />
      </Text>
    </View>
  );
}

const addDaysISO = (iso: string, n: number) => toISO(addDays(fromISO(iso), n));

function Chip({ label, active, onPress, avatar }: { label: string; active: boolean; onPress: () => void; avatar?: string }) {
  return (
    <Pressable accessibilityRole="button" {...stateProps({ selected: active })} onPress={() => { if (!active) tick(); onPress(); }} style={[styles.chip, active && { backgroundColor: colors.sel }]}>
      {avatar && <Avatar id={avatar} size={20} />}
      <Text style={{ fontSize: 13, fontWeight: '600', color: active ? colors.onSel : colors.text }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  starter: { backgroundColor: colors.card, borderRadius: radius.lg, padding: 16, gap: 10, marginTop: 12, ...glass.card },
forYou: { fontSize: 11, fontWeight: '700', color: colors.text, backgroundColor: colors.card, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2, overflow: 'hidden' },
    starterRow: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: radius.md, paddingHorizontal: 14, height: 48 },
  suggest: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 20, marginBottom: 12, paddingHorizontal: 16, paddingVertical: 12, borderRadius: radius.md, backgroundColor: colors.card, ...glass.card },
  safe: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 10 },
  filters: { position: 'absolute', left: 0, right: 0, top: 0, zIndex: 2, backgroundColor: PAGE_TOP, paddingBottom: 4 },
  parts: { flexDirection: 'row', marginHorizontal: 20, marginTop: 10, padding: 3, borderRadius: radius.pill, backgroundColor: colors.inset },
  part: { flex: 1, height: 38, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  partOn: { backgroundColor: colors.raised },
  title: { fontSize: 17, fontWeight: '700', color: colors.text },
  month: { fontSize: 13, color: colors.muted, marginTop: 2 },
  dayCell: { flex: 1, alignItems: 'center', gap: 6 },
  dayName: { fontSize: 11, color: colors.muted, fontWeight: '500' },
  dayNum: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 10, borderRadius: radius.pill, backgroundColor: colors.card },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.card, borderRadius: radius.md, paddingVertical: 16, paddingLeft: 8, paddingRight: 12, ...glass.card },
  rowActive: { ...shadow.float, elevation: 8 },
  handle: { width: 28, alignItems: 'center', justifyContent: 'center', alignSelf: 'stretch' },
  doneDot: { position: 'absolute', right: -2, bottom: -2, width: 14, height: 14, borderRadius: 7, backgroundColor: colors.easy.fg, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: colors.card },
  myDone: { width: 36, height: 36, borderRadius: 18, borderWidth: 1.5, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center' },
  myDoneOn: { backgroundColor: colors.easy.fg, borderColor: colors.easy.fg },
  editBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  // Kartla aynı sınırda durunca kapalı kartın kenarından kırmızı sızıyordu; 2 pt içeride başlar
  deleteAction: { width: 84, marginLeft: 10, marginVertical: 2, marginRight: 2, borderRadius: radius.md, overflow: 'hidden', backgroundColor: colors.danger, alignItems: 'center', justifyContent: 'center' },
  status: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.pill },
  hint: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 4, marginBottom: 10 },
  hintText: { fontSize: 11, color: colors.muted },
  rowTitle: { fontSize: 15, fontWeight: '600', color: colors.text, flexShrink: 1 },
  rowDesc: { fontSize: 12, color: colors.muted, marginTop: 3 },
  meta: { fontSize: 11, color: colors.muted },
  dial: { position: 'absolute', right: 20, bottom: 96, alignItems: 'flex-end', gap: 12 },
  dialItem: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dialLabel: { fontSize: 14, fontWeight: '700', color: colors.text, backgroundColor: colors.card, paddingHorizontal: 12, paddingVertical: 7, borderRadius: radius.sm, overflow: 'hidden' },
  dialIcon: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', marginRight: 6,
    ...shadow.float, elevation: 5,
  },
  newTip: { maxWidth: 250, gap: 2, padding: 12, borderRadius: radius.md, backgroundColor: colors.ink, marginRight: 6 },
  hintBubble: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10, paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.md, backgroundColor: colors.inset },
  fab: {
    position: 'absolute', right: 20, bottom: 24, width: 60, height: 60, borderRadius: 30,
    backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center',
    ...shadow.float, elevation: 6,
  },
});
