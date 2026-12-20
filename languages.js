// Self-contained translations for the simulation. One column for each locale
// after German, in the order below. Works on file:// as well as over HTTP.
'use strict';
window.Locale = (() => {
  const names = {de:'Deutsch',en:'English',zh:'简体中文',es:'Español',fr:'Français',
    pt:'Português',it:'Italiano',ru:'Русский',ja:'日本語',ko:'한국어',ar:'العربية',
    hi:'हिन्दी',tr:'Türkçe',id:'Bahasa Indonesia',nl:'Nederlands'};
  const codes=Object.keys(names);
  const rows=`Sprache|Language|语言|Idioma|Langue|Idioma|Lingua|Язык|言語|언어|اللغة|भाषा|Dil|Bahasa|Taal
Schließen|Close|关闭|Cerrar|Fermer|Fechar|Chiudi|Закрыть|閉じる|닫기|إغلاق|बंद करें|Kapat|Tutup|Sluiten
Ansicht|View|视图|Vista|Vue|Vista|Vista|Вид|表示|보기|العرض|दृश्य|Görünüm|Tampilan|Weergave
Simulation|Simulation|模拟|Simulación|Simulation|Simulação|Simulazione|Игра|シミュレーション|시뮬레이션|محاكاة|सिमुलेशन|Simülasyon|Simulasi|Simulatie
Schaltung|Circuit|电路|Circuito|Circuit|Circuito|Circuito|Схема|回路|회로|الدائرة|परिपथ|Devre|Rangkaian|Circuit
Archiv|Archive|档案|Archivo|Archives|Arquivo|Archivio|Архив|資料|기록|الأرشيف|संग्रह|Arşiv|Arsip|Archief
Retro Sound|Retro Sound|复古音效|Sonido retro|Son rétro|Som retrô|Suono retrò|Ретрозвук|レトロ音源|레트로 사운드|صوت كلاسيكي|रेट्रो ध्वनि|Retro ses|Suara retro|Retrogeluid
Originalton|Original sound|原声|Sonido original|Son original|Som original|Suono originale|Исходный звук|元の音|원음|الصوت الأصلي|मूल ध्वनि|Orijinal ses|Suara asli|Origineel geluid
Ton|Sound|声音|Sonido|Son|Som|Audio|Звук|音声|소리|الصوت|ध्वनि|Ses|Suara|Geluid
Ton einschalten|Unmute|取消静音|Activar sonido|Activer le son|Ativar som|Attiva audio|Включить звук|消音解除|소리 켜기|تشغيل الصوت|ध्वनि चालू करें|Sesi aç|Aktifkan suara|Geluid aan
Ton ausschalten|Mute|静音|Silenciar|Couper le son|Silenciar|Disattiva audio|Выключить звук|消音|음소거|كتم الصوت|ध्वनि बंद करें|Sesi kapat|Bisukan|Geluid uit
Spielanleitung|How to play|玩法说明|Cómo jugar|Comment jouer|Como jogar|Come si gioca|Как играть|遊び方|게임 방법|طريقة اللعب|कैसे खेलें|Nasıl oynanır|Cara bermain|Speluitleg
Vollbild|Full screen|全屏|Pantalla completa|Plein écran|Tela cheia|Schermo intero|Во весь экран|全画面|전체 화면|ملء الشاشة|पूर्ण स्क्रीन|Tam ekran|Layar penuh|Volledig scherm
Vollbild verlassen|Exit full screen|退出全屏|Salir de pantalla completa|Quitter le plein écran|Sair da tela cheia|Esci da schermo intero|Выйти из полноэкранного режима|全画面を終了|전체 화면 종료|الخروج من ملء الشاشة|पूर्ण स्क्रीन से बाहर|Tam ekrandan çık|Keluar layar penuh|Volledig scherm verlaten
Winkel|Angle|角度|Ángulo|Angle|Ângulo|Angolo|Угол|角度|각도|الزاوية|कोण|Açı|Sudut|Hoek
Schlag|Hit|击球|Golpe|Frappe|Bater|Colpo|Удар|打つ|치기|ضربة|शॉट|Vur|Pukul|Slag
Spieler|Player|玩家|Jugador|Joueur|Jogador|Giocatore|Игрок|プレイヤー|플레이어|لاعب|खिलाड़ी|Oyuncu|Pemain|Speler
KI|AI|电脑|IA|IA|IA|IA|ИИ|AI|AI|الحاسوب|एआई|YZ|AI|AI
Du|You|你|Tú|Vous|Você|Tu|Вы|あなた|나|أنت|आप|Sen|Anda|Jij
KI-Gegner|AI opponent|电脑对手|Rival IA|Adversaire IA|Rival IA|Rivale IA|Соперник ИИ|AI対戦相手|AI 상대|الخصم الآلي|एआई विरोधी|YZ rakip|Lawan AI|AI-tegenstander
Pause|Pause|暂停|Pausa|Pause|Pausa|Pausa|Пауза|一時停止|일시 정지|إيقاف مؤقت|विराम|Duraklat|Jeda|Pauze
Weiter|Resume|继续|Seguir|Reprendre|Continuar|Riprendi|Далее|再開|계속|متابعة|जारी रखें|Devam|Lanjut|Verder
Revanche|Rematch|再来一场|Revancha|Revanche|Revanche|Rivincita|Реванш|再試合|재경기|إعادة المباراة|फिर खेलें|Rövanş|Tanding lagi|Revanche
Gegen KI|Vs AI|人机|Vs IA|Contre IA|Vs IA|Vs IA|С ИИ|AI対戦|AI 대전|ضد الآلة|एआई से|YZ ile|Vs AI|Tegen AI
Zu zweit|2 players|双人|2 jugadores|2 joueurs|2 jogadores|2 giocatori|Вдвоём|2人|2인|لاعبان|2 खिलाड़ी|2 oyuncu|2 pemain|2 spelers
Turnier|Tournament|锦标赛|Torneo|Tournoi|Torneio|Torneo|Турнир|大会|대회|بطولة|टूर्नामेंट|Turnuva|Turnamen|Toernooi
Turnier beenden|End tournament|结束锦标赛|Terminar torneo|Fin du tournoi|Encerrar torneio|Termina torneo|Завершить турнир|大会を終了|대회 종료|إنهاء البطولة|टूर्नामेंट समाप्त करें|Turnuvayı bitir|Akhiri turnamen|Toernooi stoppen
Demo|Demo|演示|Demo|Démo|Demo|Demo|Демо|デモ|시연|عرض|डेमो|Demo|Demo|Demo
Selbst spielen|Play|开始|Jugar|Jouer|Jogar|Gioca|Играть|プレイ|시작|العب|खेलें|Oyna|Main|Spelen
Aufschlag wechseln|Switch serve|换发球|Cambiar saque|Changer de service|Trocar saque|Cambia servizio|Смена подачи|サーブ交代|서브 교체|تبديل الإرسال|सर्व बदलें|Servisi değiştir|Ganti servis|Service wisselen
Neuer Ball|New ball|新球|Nueva bola|Nouvelle balle|Nova bola|Nuova palla|Новый мяч|新しい球|새 공|كرة جديدة|नई गेंद|Yeni top|Bola baru|Nieuwe bal
Röhre vergrößern|Zoom in|放大屏幕|Ampliar|Agrandir|Ampliar|Ingrandisci|Увеличить|拡大|확대|تكبير|बड़ा करें|Büyüt|Perbesar|Inzoomen
Gerät anzeigen|Zoom out|显示整机|Reducir|Réduire|Reduzir|Riduci|Уменьшить|縮小|축소|تصغير|छोटा करें|Küçült|Perkecil|Uitzoomen
Einstellungen|Settings|设置|Ajustes|Réglages|Configurações|Impostazioni|Настройки|設定|설정|الإعدادات|सेटिंग्स|Ayarlar|Pengaturan|Instellingen
Oszilloskop aus|Scope off|示波器已关|Equipo apagado|Appareil éteint|Aparelho desligado|Strumento spento|Прибор выключен|電源オフ|전원 꺼짐|الجهاز مطفأ|यंत्र बंद|Cihaz kapalı|Alat mati|Apparaat uit
Match beendet|Match over|比赛结束|Fin del partido|Match terminé|Fim da partida|Partita finita|Матч окончен|試合終了|경기 종료|انتهت المباراة|मैच समाप्त|Maç bitti|Laga selesai|Wedstrijd voorbij
Aufprall abwarten|Wait for bounce|等待落地|Espera el bote|Attendre le rebond|Aguarde o quique|Attendi il rimbalzo|Ждите отскока|バウンド待ち|바운드 대기|انتظر الارتداد|टप्पे तक रुकें|Sekmeyi bekle|Tunggu pantulan|Wacht op de stuit
Vorführung läuft|Demo running|演示中|Demostración|Démonstration|Demonstração|Dimostrazione|Демонстрация|デモ再生中|시연 중|العرض جارٍ|डेमो चालू|Demo sürüyor|Demo berjalan|Demo actief
Netz|Net|球网|Red|Filet|Rede|Rete|Сетка|ネット|네트|الشبكة|नेट|File|Net|Net
Ball im Aus|Out|出界|Fuera|Faute|Fora|Fuori|Аут|アウト|아웃|خارج الملعب|बाहर|Dışarıda|Keluar|Uit
Ball im Spiel|In play|比赛中|En juego|En jeu|Em jogo|In gioco|В игре|プレイ中|경기 중|الكرة في اللعب|खेल जारी|Oyunda|Bermain|In het spel
Aufschlag|Serve|发球|Saque|Service|Saque|Servizio|Подача|サーブ|서브|إرسال|सर्व|Servis|Servis|Service
Am Zug|Turn|回击|Turno|Tour|Vez|Turno|Ход|打順|차례|الدور|बारी|Sıra|Giliran|Beurt
Spielmodus|Game mode|游戏模式|Modo de juego|Mode de jeu|Modo de jogo|Modalità|Режим игры|ゲームモード|게임 모드|نمط اللعب|खेल मोड|Oyun modu|Mode permainan|Spelmodus
Schiedsrichter|Umpire|裁判|Árbitro|Arbitre|Árbitro|Arbitro|Судья|審判|심판|الحكم|अंपायर|Hakem|Wasit|Scheidsrechter
Freies Spiel|Free play|自由练习|Juego libre|Jeu libre|Jogo livre|Gioco libero|Свободная игра|フリープレイ|자유 경기|لعب حر|मुक्त खेल|Serbest oyun|Bermain bebas|Vrij spel
Turnier · 2 Gewinnsätze|Best of 3 sets|三盘两胜|Al mejor de 3 sets|2 sets gagnants|Melhor de 3 sets|Al meglio di 3 set|До двух сетов|2セット先取|3세트 2선승|الفوز بمجموعتين|तीन में से दो सेट|2 set kazanan|Menang 2 set|2 gewonnen sets
KI-Spielstärke|AI difficulty|电脑难度|Nivel de IA|Niveau de l’IA|Nível da IA|Livello IA|Сложность ИИ|AIの強さ|AI 난이도|صعوبة الخصم|एआई स्तर|YZ zorluğu|Tingkat AI|AI-niveau
Leicht|Easy|简单|Fácil|Facile|Fácil|Facile|Легко|初級|쉬움|سهل|आसान|Kolay|Mudah|Makkelijk
Mittel|Medium|中等|Medio|Moyen|Médio|Medio|Средне|中級|보통|متوسط|मध्यम|Orta|Sedang|Gemiddeld
Schwer|Hard|困难|Difícil|Difficile|Difícil|Difficile|Сложно|上級|어려움|صعب|कठिन|Zor|Sulit|Moeilijk
Drehtempo|Dial speed|旋钮速度|Velocidad del dial|Vitesse du bouton|Velocidade do seletor|Velocità manopola|Скорость ручки|回転速度|회전 속도|سرعة الدوران|घुमाने की गति|Dönüş hızı|Kecepatan putar|Draaisnelheid
Fein|Fine|微调|Fino|Fin|Fino|Fine|Точно|微調整|미세|دقيق|धीमा|Hassas|Halus|Fijn
Standard|Default|默认|Por defecto|Par défaut|Padrão|Predefinito|По умолчанию|標準|기본값|افتراضي|डिफ़ॉल्ट|Varsayılan|Bawaan|Standaard
Schnell|Fast|快速|Rápido|Rapide|Rápido|Veloce|Быстро|高速|빠름|سريع|तेज़|Hızlı|Cepat|Snel
Geräteansicht|Instrument|仪器视图|Instrumento|Appareil|Aparelho|Strumento|Прибор|機器|기기|الجهاز|उपकरण|Cihaz|Perangkat|Apparaat
Schirm|Screen|屏幕|Pantalla|Écran|Tela|Schermo|Экран|画面|화면|الشاشة|स्क्रीन|Ekran|Layar|Scherm
Schwerkraft|Gravity|重力|Gravedad|Gravité|Gravidade|Gravità|Гравитация|重力|중력|الجاذبية|गुरुत्व|Yer çekimi|Gravitasi|Zwaartekracht
Erde|Earth|地球|Tierra|Terre|Terra|Terra|Земля|地球|지구|الأرض|पृथ्वी|Dünya|Bumi|Aarde
Mond|Moon|月球|Luna|Lune|Lua|Luna|Луна|月|달|القمر|चंद्रमा|Ay|Bulan|Maan
Jupiter|Jupiter|木星|Júpiter|Jupiter|Júpiter|Giove|Юпитер|木星|목성|المشتري|बृहस्पति|Jüpiter|Jupiter|Jupiter
Leuchtspur|Trace|光迹|Trazo|Trace|Traço|Traccia|Луч|輝線|궤적|الأثر|प्रकाश रेखा|İz|Jejak|Lichtspoor
Grün|Green|绿色|Verde|Vert|Verde|Verde|Зелёный|緑|녹색|أخضر|हरा|Yeşil|Hijau|Groen
Blauweiß · Film|Blue-white · Film|蓝白 · 影片|Blanco azulado · Cine|Blanc bleuté · Film|Branco azulado · Filme|Bianco blu · Film|Голубой · Кино|青白 · 映像|청백색 · 필름|أبيض مزرق · فيلم|नीला-सफ़ेद · फ़िल्म|Mavi beyaz · Film|Putih kebiruan · Film|Blauwwit · Film
Nachleuchten|Persistence|余辉|Persistencia|Rémanence|Persistência|Persistenza|Послесвечение|残光|잔광|توهج متبقٍ|आफ्टरग्लो|Kalıcılık|Pendar sisa|Nagloeien
Filmspur|Film trace|影片轨迹|Trazo de película|Trace du film|Traço de filme|Traccia film|Кинослед|映像の軌跡|필름 궤적|أثر الفيلم|फ़िल्म रेखा|Film izi|Jejak film|Filmspoor
kurz|short|短|corto|court|curto|breve|коротко|短い|짧게|قصير|कम|kısa|singkat|kort
Zweistufig|Two-stage|两阶段|Dos etapas|Deux phases|Duas fases|Due fasi|Две фазы|2段階|2단계|مرحلتان|दो चरण|İki aşama|Dua tahap|Twee fasen
Strahlunruhe|Beam jitter|光束抖动|Temblor del haz|Instabilité du faisceau|Oscilação do feixe|Tremolio del fascio|Дрожание луча|ビームの揺れ|빔 떨림|اهتزاز الشعاع|किरण कंपन|Işın titreşimi|Getaran berkas|Bundeltrilling
mit Netzbrumm|mains hum|电源干扰|zumbido de red|ronflement secteur|zumbido da rede|ronzio di rete|сетевой фон|電源ハム|전원 잡음|طنين الشبكة|विद्युत गुंजन|şebeke uğultusu|dengung listrik|netbrom
Stabiles Bild|Steady image|稳定画面|Imagen estable|Image stable|Imagem estável|Immagine stabile|Без дрожания|安定表示|안정된 화면|صورة ثابتة|स्थिर चित्र|Sabit görüntü|Gambar stabil|Stabiel beeld
Filmkorn|Film grain|胶片颗粒|Grano de película|Grain du film|Grão de filme|Grana pellicola|Зернистость|フィルム粒子|필름 입자|حبيبات الفيلم|फ़िल्म कण|Film grenleri|Butiran film|Filmkorrel
Bewegt|Moving|动态|Animado|Animé|Animado|Animata|В движении|動的|움직임|متحرك|गतिशील|Hareketli|Bergerak|Bewegend
Statisch|Static|静态|Estático|Fixe|Estático|Statica|Статично|静的|고정|ثابت|स्थिर|Sabit|Statis|Stil
Aus|Off|关闭|Desactivado|Désactivé|Desligado|Disattivato|Выкл.|オフ|끄기|إيقاف|बंद|Kapalı|Mati|Uit
Zeitmaßstab|Time scale|时间比例|Escala de tiempo|Échelle de temps|Escala de tempo|Scala temporale|Скорость времени|時間倍率|시간 배율|مقياس الوقت|समय पैमाना|Zaman ölçeği|Skala waktu|Tijdschaal
Echtzeit|Real time|实时|Tiempo real|Temps réel|Tempo real|Tempo reale|Реальное время|リアルタイム|실시간|وقت حقيقي|वास्तविक समय|Gerçek zaman|Waktu nyata|Realtime
Zeitlupe|Slow motion|慢动作|Cámara lenta|Ralenti|Câmera lenta|Rallentatore|Замедление|スロー|슬로 모션|حركة بطيئة|धीमी गति|Ağır çekim|Gerak lambat|Vertraagd
Laborabgleich und Spielregeln|Calibration and rules|校准和规则|Calibración y reglas|Étalonnage et règles|Calibração e regras|Taratura e regole|Настройка и правила|調整とルール|보정 및 규칙|المعايرة والقواعد|समायोजन और नियम|Kalibrasyon ve kurallar|Kalibrasi dan aturan|Afstelling en regels
Platzlänge|Court length|球场长度|Largo de pista|Longueur du court|Comprimento da quadra|Lunghezza campo|Длина корта|コートの長さ|코트 길이|طول الملعب|कोर्ट की लंबाई|Kort uzunluğu|Panjang lapangan|Baanlengte
Netzhöhe|Net height|球网高度|Altura de la red|Hauteur du filet|Altura da rede|Altezza rete|Высота сетки|ネットの高さ|네트 높이|ارتفاع الشبكة|नेट की ऊँचाई|File yüksekliği|Tinggi net|Nethoogte
Schlagkraft|Hit power|击球力度|Potencia|Puissance|Força|Potenza|Сила удара|打球の強さ|타격 강도|قوة الضربة|शॉट की ताकत|Vuruş gücü|Daya pukul|Slagkracht
Spielende|End of rally|回合结束|Fin del punto|Fin de l’échange|Fim da jogada|Fine scambio|Конец розыгрыша|ラリー終了|랠리 종료|نهاية التبادل|रैली का अंत|Ralli sonu|Akhir reli|Einde rally
Feldrand · automatisch|Boundary · auto|边界 · 自动|Límite · auto|Limite · auto|Limite · auto|Bordo · auto|Край · авто|端 · 自動|경계 · 자동|الحد · تلقائي|सीमा · स्वतः|Sınır · otomatik|Batas · otomatis|Rand · automatisch
2. Aufprall · manuell|2nd bounce · manual|二次落地 · 手动|2.º bote · manual|2e rebond · manuel|2º quique · manual|2º rimbalzo · manuale|2-й отскок · вручную|2バウンド · 手動|두 번째 바운드 · 수동|ارتداد ثانٍ · يدوي|दूसरा टप्पा · मैनुअल|2. sekme · elle|Pantulan ke-2 · manual|2e stuit · handmatig
Grundabgleich wiederherstellen|Reset calibration|恢复默认值|Restaurar valores|Réglages initiaux|Restaurar padrões|Ripristina valori|Сбросить настройки|初期設定に戻す|기본값 복원|استعادة الإعدادات|मूल सेटिंग वापस लाएँ|Ayarları sıfırla|Atur ulang|Standaard herstellen
Oszilloskop neu abgleichen|Recalibrate scope|重新校准示波器|Recalibrar osciloscopio|Recalibrer l’oscilloscope|Recalibrar osciloscópio|Ricalibra oscilloscopio|Настроить осциллограф|オシロスコープを再調整|오실로스코프 재보정|معايرة راسم الإشارة|ऑसिलोस्कोप समायोजित करें|Osiloskobu ayarla|Kalibrasi osiloskop|Oscilloscoop ijken
Einzel|Singles|单打|Individual|Simple|Simples|Singolare|Одиночный|シングルス|단식|فردي|एकल|Tekler|Tunggal|Enkel
Sätze|Sets|盘|Sets|Sets|Sets|Set|Сеты|セット|세트|مجموعات|सेट|Set|Set|Sets
Spiele|Games|局|Juegos|Jeux|Games|Giochi|Геймы|ゲーム|게임|أشواط|गेम|Oyun|Gim|Games
Punkte|Points|分|Puntos|Points|Pontos|Punti|Очки|ポイント|점수|نقاط|अंक|Puan|Poin|Punten
Sieg|Winner|获胜|Victoria|Victoire|Vitória|Vittoria|Победа|勝者|승리|الفائز|विजेता|Kazanan|Pemenang|Winnaar
Punkt|Point|得分|Punto|Point|Ponto|Punto|Очко|ポイント|득점|نقطة|अंक|Puan|Poin|Punt
Spiel|Game|赢局|Juego|Jeu|Game|Gioco|Гейм|ゲーム|게임|شوط|गेम|Oyun|Gim|Game
Satz|Set|赢盘|Set|Set|Set|Set|Сет|セット|세트|مجموعة|सेट|Set|Set|Set
Match|Match|比赛|Partido|Match|Partida|Partita|Матч|試合|경기|مباراة|मैच|Maç|Laga|Wedstrijd
1. Aufschlag|First serve|一发|Primer saque|1er service|1º saque|Prima battuta|1-я подача|第1サーブ|첫 서브|الإرسال الأول|पहली सर्व|İlk servis|Servis pertama|Eerste service
2. Aufschlag|Second serve|二发|Segundo saque|2e service|2º saque|Seconda battuta|2-я подача|第2サーブ|두 번째 서브|الإرسال الثاني|दूसरी सर्व|İkinci servis|Servis kedua|Tweede service
Matchball|Match point|赛点|Punto de partido|Balle de match|Match point|Match point|Матчбол|マッチポイント|매치 포인트|نقطة المباراة|मैच पॉइंट|Maç puanı|Poin laga|Matchpoint
Satzball|Set point|盘点|Punto de set|Balle de set|Set point|Set point|Сетбол|セットポイント|세트 포인트|نقطة المجموعة|सेट पॉइंट|Set puanı|Poin set|Setpoint
Breakball|Break point|破发点|Punto de quiebre|Balle de break|Break point|Palla break|Брейк-пойнт|ブレークポイント|브레이크 포인트|نقطة كسر الإرسال|ब्रेक पॉइंट|Servis kırma puanı|Break point|Breakpoint
Einstand|Deuce|平分|Iguales|Égalité|Iguais|Parità|Ровно|デュース|듀스|تعادل|ड्यूस|Berabere|Deuce|Gelijk
Vorteil|Advantage|占先|Ventaja|Avantage|Vantagem|Vantaggio|Больше|アドバンテージ|어드밴티지|أفضلية|बढ़त|Avantaj|Keuntungan|Voordeel
Tiebreak|Tiebreak|抢七|Desempate|Jeu décisif|Desempate|Tie-break|Тай-брейк|タイブレーク|타이브레이크|شوط فاصل|टाईब्रेक|Tie-break|Tiebreak|Tiebreak
Doppelfehler|Double fault|双误|Doble falta|Double faute|Dupla falta|Doppio fallo|Двойная ошибка|ダブルフォルト|더블 폴트|خطأ مزدوج|दोहरी गलती|Çift hata|Kesalahan ganda|Dubbele fout
Im Netz|Into the net|下网|En la red|Dans le filet|Na rede|In rete|В сетку|ネットに直撃|네트에 걸림|في الشبكة|नेट में|Filede|Kena net|In het net
Zu kurz|Too short|过短|Corta|Trop court|Curta|Corta|Коротко|短すぎ|너무 짧음|قصيرة|बहुत छोटा|Kısa|Terlalu pendek|Te kort
Zu lang|Too long|过长|Larga|Trop long|Longa|Lunga|Длинно|長すぎ|너무 긺|طويلة|बहुत लंबा|Uzun|Terlalu panjang|Te lang
Zweimal auf|Double bounce|两次落地|Doble bote|Deux rebonds|Dois quiques|Due rimbalzi|Два отскока|2バウンド|두 번 튐|ارتدادان|दो टप्पे|İki sekme|Dua pantulan|Tweemaal gestuit
Nicht erreicht|Missed return|未接球|Sin devolución|Retour manqué|Sem devolução|Risposta mancata|Пропущен|返球失敗|리턴 실패|لم تُرد الكرة|चूक गए|Kaçırdı|Gagal membalas|Gemist
Zu früh|Too early|过早|Muy pronto|Trop tôt|Muito cedo|Troppo presto|Рано|早すぎ|너무 빠름|مبكر جدًا|बहुत जल्दी|Çok erken|Terlalu dini|Te vroeg
Ball ruht|Ball at rest|球已停止|Bola quieta|Balle arrêtée|Bola parada|Palla ferma|Мяч лежит|球が停止|공 정지|الكرة ساكنة|गेंद रुकी|Top durdu|Bola berhenti|Bal ligt stil
Aufschlag frei|Ready to serve|准备发球|Al saque|Au service|Pode sacar|Al servizio|Подавайте|サーブ可能|서브 준비|جاهز للإرسال|सर्व करें|Servis hazır|Siap servis|Klaar voor service
netReason|The ball failed to clear the net.|球没越过网。|La pelota no superó la red.|La balle n’a pas franchi le filet.|A bola não passou da rede.|La palla non ha superato la rete.|Мяч не перелетел через сетку.|ネットを越えませんでした。|공이 네트를 넘지 못했습니다.|لم تتجاوز الكرة الشبكة.|गेंद नेट पार नहीं कर पाई।|Top fileyi aşamadı.|Bola tidak melewati net.|De bal kwam niet over het net.
shortReason|The ball landed on your own side.|球落在己方半场。|Botó en el campo propio.|Rebond dans son propre camp.|A bola caiu no próprio lado.|La palla è caduta nel proprio campo.|Мяч упал на своей половине.|自陣に落ちました。|공이 자기 코트에 떨어졌습니다.|سقطت الكرة في ملعب الضارب.|गेंद अपने पाले में गिरी।|Top kendi sahasına düştü.|Bola jatuh di sisi sendiri.|De bal viel op de eigen helft.
longReason|The serve landed beyond the service line.|发球越过发球线。|El saque pasó la línea de servicio.|Service au-delà de la ligne de service.|O saque passou da linha de serviço.|Servizio oltre la linea di battuta.|Подача за линию подачи.|サービスラインを越えました。|서브가 서비스 라인을 넘었습니다.|تجاوزت الكرة خط الإرسال.|सर्व सर्विस लाइन के पार गिरी।|Servis çizgiyi geçti.|Servis melewati garis servis.|De opslag ging voorbij de servicelijn.
wideReason|The first bounce would be past the baseline.|第一落点在底线外。|El primer bote sería fuera de la pista.|Premier rebond au-delà de la ligne de fond.|O primeiro quique seria além da linha de fundo.|Primo rimbalzo oltre la linea di fondo.|Первый отскок за задней линией.|最初の着地点がベースラインの外です。|첫 바운드가 베이스라인 밖입니다.|أول ارتداد بعد خط النهاية.|पहला टप्पा बेसलाइन के पार होता।|İlk sekme dip çizgisinin dışında.|Pantulan pertama di luar garis belakang.|De eerste stuit zou voorbij de achterlijn zijn.
twiceReason|The ball bounced twice before the return.|回击前球已落地两次。|La pelota botó dos veces antes de la devolución.|Deux rebonds avant le retour.|A bola quicou duas vezes antes da devolução.|Due rimbalzi prima della risposta.|Два отскока до удара.|返球前に2回弾みました。|리턴 전에 두 번 튀었습니다.|ارتدت الكرة مرتين قبل الرد.|लौटाने से पहले गेंद दो बार उछली।|Top vuruştan önce iki kez sekti.|Bola memantul dua kali sebelum dibalas.|De bal stuitte twee keer voor de return.
lateReason|The ball landed in and was not returned.|球落在界内，未能回击。|La pelota entró y no fue devuelta.|Balle bonne, sans retour.|Bola dentro, sem devolução.|Palla in campo, nessuna risposta.|Мяч в корте, ответа нет.|コート内に落ち、返球できませんでした。|코트 안에 떨어진 공을 놓쳤습니다.|سقطت الكرة داخل الملعب ولم تُرد.|गेंद अंदर गिरी और लौटाई नहीं गई।|İçeri düşen top karşılanmadı.|Bola masuk dan tidak dibalas.|De bal was in en werd niet teruggeslagen.
earlyReason|Let the serve bounce before returning it.|接发球前须等球落地一次。|Espera el bote antes de devolver el saque.|Laissez rebondir la balle avant le retour de service.|Deixe o saque quicar antes de devolver.|Lascia rimbalzare la battuta prima di rispondere.|Дождитесь отскока при подаче.|サーブは1回弾んでから返します。|서브는 한 번 튄 뒤에 받으세요.|انتظر ارتداد الإرسال قبل الرد.|सर्व लौटाने से पहले एक टप्पा लगने दें।|Servisi karşılamadan önce sekmesini bekle.|Tunggu servis memantul sebelum membalas.|Laat de service eerst stuiten.
stillReason|The ball stopped after landing.|落地后球停止了。|La pelota se paró al caer.|La balle s’est immobilisée au sol.|A bola parou ao cair.|La palla si è fermata a terra.|Мяч остановился после падения.|着地後に止まりました。|공이 바닥에서 멈췄습니다.|توقفت الكرة بعد سقوطها.|गेंद गिरकर रुक गई।|Top yere düşünce durdu.|Bola berhenti setelah jatuh.|De bal bleef na de landing liggen.
Relaisbank|Relay bank|继电器组|Relés|Relais|Relés|Relè|Реле|リレー群|릴레이|المرحلات|रिले|Röleler|Relai|Relais
Schaltplan|Schematic|电路图|Esquema|Schéma|Esquema|Schema|Чертёж|回路図|회로도|المخطط|आरेख|Şema|Skema|Schema
Ausschnitt|Detail|局部|Detalle|Détail|Detalhe|Dettaglio|Фрагмент|詳細|상세|تفاصيل|विवरण|Ayrıntı|Detail|Detail
Vertikalzweig|Vertical|垂直|Vertical|Vertical|Vertical|Verticale|Вертикаль|垂直|수직|رأسي|ऊर्ध्वाधर|Dikey|Vertikal|Verticaal
Horizontalzweig|Horizontal|水平|Horizontal|Horizontal|Horizontal|Orizzontale|Горизонталь|水平|수평|أفقي|क्षैतिज|Yatay|Horizontal|Horizontaal
Bedienlogik|Control logic|控制逻辑|Control|Commande|Controle|Comandi|Управление|制御|제어|التحكم|नियंत्रण|Kontrol|Kontrol|Besturing
Bildumschaltung|Display switching|显示切换|Conmutación|Commutation|Comutação|Commutazione|Коммутация|表示切替|화면 전환|تبديل العرض|स्क्रीन स्विच|Ekran geçişi|Alih tampilan|Beeldschakeling
Relais oder Verstärker zum Messen wählen|Select a relay or amplifier to measure it|选择继电器或放大器进行测量|Elige un relé o amplificador para medir|Sélectionnez un relais ou un ampli à mesurer|Escolha um relé ou amplificador para medir|Scegli un relè o un amplificatore da misurare|Выберите реле или усилитель для измерения|リレーか増幅器を選択して測定|측정할 릴레이나 증폭기 선택|اختر مرحلًا أو مضخمًا للقياس|मापने के लिए रिले या एम्पलीफायर चुनें|Ölçmek için röle veya yükselteç seç|Pilih relai atau penguat untuk diukur|Kies een relais of versterker om te meten
Am Oszilloskop|Oscilloscope|示波器|Osciloscopio|Oscilloscope|Osciloscópio|Oscilloscopio|Осциллограф|オシロスコープ|오실로스코프|راسم الإشارة|ऑसिलोस्कोप|Osiloskop|Osiloskop|Oscilloscoop
playGuide|Turn the dial up or right to aim higher. Press the red button to serve or take over the demo. Once the ball crosses the net, return it in the air or after one bounce.|向上或向右拖动旋钮可提高角度。按红键发球或接管演示。球过网后可截击或等落地一次再回击。|Gira el mando hacia arriba o a la derecha para elevar la pelota. El botón rojo saca o interrumpe la demo. Tras cruzar la red, devuelve de volea o tras un bote.|Glissez vers le haut ou la droite pour lever le tir. Le bouton rouge sert ou interrompt la démo. Après le filet, jouez de volée ou après un rebond.|Arraste para cima ou à direita para elevar a bola. O botão vermelho saca ou assume a demonstração. Após a rede, devolva de voleio ou após um quique.|Trascina in alto o a destra per alzare il tiro. Il tasto rosso serve o interrompe la demo. Superata la rete, rispondi al volo o dopo un rimbalzo.|Ведите ручку вверх или вправо для высокого удара. Красная кнопка подаёт или прерывает демо. После сетки бейте с лёта или после отскока.|つまみを上か右に動かすと高く飛びます。赤ボタンでサーブまたはデモを中断。ネットを越えたらノーバウンドか1バウンドで返します。|위나 오른쪽으로 돌리면 높아집니다. 빨간 버튼으로 서브하거나 시연을 끝내세요. 네트를 넘으면 바로 또는 한 번 튄 뒤 치세요.|اسحب للأعلى أو لليمين لرفع الكرة. الزر الأحمر يرسل أو ينهي العرض. بعد عبور الشبكة رد الكرة مباشرة أو بعد ارتداد واحد.|ऊँचा मारने के लिए नॉब ऊपर या दाएँ खींचें। लाल बटन से सर्व करें या डेमो रोकें। नेट पार करने पर सीधे या एक टप्पे के बाद लौटाएँ।|Yüksek vuruş için yukarı veya sağa sürükle. Kırmızı tuş servis atar veya demoyu bitirir. Fileden sonra havada ya da tek sekmede vur.|Geser ke atas atau kanan untuk memukul lebih tinggi. Tombol merah memulai servis atau mengambil alih demo. Setelah melewati net, balas langsung atau setelah satu pantulan.|Sleep omhoog of naar rechts voor een hogere bal. De rode knop serveert of beëindigt de demo. Sla na het net direct of na één stuit terug.
aiGuide|Against AI you play on the left. Adjust difficulty and dial speed in Settings. In free play for two, keep your own score.|人机对战时你在左侧。在设置里调整难度和旋钮速度。双人自由模式自行计分。|Contra la IA juegas a la izquierda. Ajusta el nivel y la velocidad en Ajustes. En juego libre a dos, llevad la cuenta.|Contre l’IA, vous êtes à gauche. Réglez le niveau et la vitesse dans les réglages. À deux en jeu libre, comptez vos points.|Contra a IA você joga à esquerda. Ajuste o nível e a velocidade nas configurações. A dois no modo livre, contem os pontos.|Contro l’IA giochi a sinistra. Regola livello e velocità nelle impostazioni. In modalità libera a due tenete il punteggio.|Против ИИ вы слева. Уровень и скорость задаются в настройках. В свободной игре вдвоём считайте очки сами.|AI戦では左側を操作します。設定で強さと回転速度を変更。2人のフリープレイは各自で得点を数えます。|AI 대전은 왼쪽입니다. 설정에서 난이도와 속도를 조절하세요. 2인 자유 경기는 직접 점수를 셉니다.|تلعب يسارًا ضد الحاسوب. اضبط الصعوبة والسرعة في الإعدادات. في اللعب الحر لشخصين احسبا النقاط بنفسيكما.|एआई के विरुद्ध आप बाईं ओर हैं। सेटिंग्स में स्तर और गति बदलें। दो खिलाड़ियों के मुक्त खेल में खुद अंक गिनें।|YZ’ye karşı soldasın. Ayarlarda seviye ve hızı değiştir. İki kişilik serbest oyunda puanı kendiniz sayın.|Lawan AI dari kiri. Atur tingkat dan kecepatan di pengaturan. Hitung skor sendiri saat bermain bebas berdua.|Tegen AI speel je links. Pas niveau en snelheid aan in de instellingen. Tel zelf de punten bij vrij spel met twee.
rulesGuide|Serve into the marked box. Wait for the first bounce on a serve, then volleys are allowed. Two bounces lose the point. A service fault gives you one more try.|发球须落入标记区。接发球须等一次落地，随后可截击。球落地两次即失分。发球失误可再试一次。|Saca al área marcada. Espera el bote del saque, luego puedes volear. Dos botes pierden el punto. Tienes dos saques.|Servez dans la zone marquée. Laissez rebondir le service, puis les volées sont permises. Deux rebonds font perdre le point. Deux essais au service.|Saque na área marcada. Espere o saque quicar, depois pode volear. Dois quiques perdem o ponto. Há duas tentativas de saque.|Servi nell’area indicata. Aspetta il rimbalzo del servizio, poi puoi giocare al volo. Due rimbalzi costano il punto. Hai due battute.|Подавайте в отмеченную зону. При подаче ждите отскока, затем можно бить с лёта. Два отскока означают потерю очка. Две попытки подачи.|枠内にサーブ。レシーブは1バウンド後、その後はボレー可。2バウンドで失点。サーブは2回まで。|표시된 구역에 서브하세요. 서브만 한 번 튄 뒤 받고 이후 발리할 수 있습니다. 두 번 튀면 실점합니다. 서브 기회는 두 번입니다.|أرسل إلى المنطقة المحددة. انتظر ارتداد الإرسال ثم يُسمح بالرد المباشر. ارتدادان يخسران النقطة. لك محاولتان للإرسال.|चिह्नित क्षेत्र में सर्व करें। सर्व पर एक टप्पा ज़रूरी है, फिर वॉली कर सकते हैं। दो टप्पों पर अंक खोते हैं। सर्व के दो मौके हैं।|İşaretli alana servis at. Servis bir kez sekmeli, sonra vole serbest. İki sekmede puan kaybedilir. İki servis hakkın var.|Servis ke kotak bertanda. Tunggu pantulan servis, lalu boleh voli. Dua pantulan berarti kehilangan poin. Ada dua kesempatan servis.|Serveer in het gemarkeerde vak. Laat de service stuiten, daarna mag je volleren. Bij twee stuiten verlies je het punt. Je hebt twee opslagpogingen.
scoreGuide|Gold marks the server. Tap the score for the last trajectory and sets. Win two sets. At 6–6, play to at least 7 with a two-point lead. T ends the match.|金点标记发球方。点比分查看轨迹和盘分。先赢两盘获胜。6比6抢七，须领先两分。按 T 结束。|El punto dorado indica quién saca. Toca el marcador para ver la trayectoria y los sets. Gana dos sets. Con 6–6, desempate a 7 con dos de ventaja. T termina.|Le point doré indique le serveur. Touchez le score pour la trajectoire et les sets. Deux sets gagnants. À 6–6, jeu décisif à 7 avec deux points d’écart. T termine le match.|O ponto dourado marca o sacador. Toque no placar para ver trajetória e sets. Vença dois sets. Em 6–6, desempate até 7 com dois de vantagem. T encerra.|L’oro indica chi serve. Tocca il punteggio per traiettoria e set. Vinci due set. Sul 6–6 si arriva a 7 con due punti di scarto. T termina.|Золотая метка у подающего. Нажмите на счёт для просмотра траектории и сетов. Победа в двух сетах. При 6–6 игра до 7 с разницей в два. T завершает матч.|金色がサーバー。得点を押すと軌跡とセットを表示。2セット先取。6対6なら7点以上で2点差まで。Tで終了。|금색은 서버입니다. 점수를 누르면 궤적과 세트가 보입니다. 두 세트를 따면 승리합니다. 6–6이면 7점 이상 두 점 차까지 진행합니다. T로 종료합니다.|الذهبي يحدد المرسل. اضغط النتيجة لرؤية المسار والمجموعات. الفوز بمجموعتين. عند 6–6 العب إلى 7 بفارق نقطتين. ينهي T المباراة.|सुनहरा चिह्न सर्वर है। स्कोर दबाकर पथ और सेट देखें। दो सेट जीतें। 6–6 पर कम से कम 7 अंक और दो की बढ़त चाहिए। T से समाप्त करें।|Altın nokta servis atanda. Skora dokunarak izi ve setleri gör. İki set kazan. 6–6 olursa en az 7 puan ve iki fark gerekir. T maçı bitirir.|Emas menandai pelaku servis. Ketuk skor untuk lintasan dan set. Menang dua set. Saat 6–6, raih minimal 7 dengan selisih dua. T mengakhiri laga.|Goud markeert de serveerder. Tik op de score voor baan en sets. Win twee sets. Bij 6–6 tot minstens 7 met twee punten verschil. T stopt de wedstrijd.
scopeGuide|Tap the glass to zoom. Drag a dial, scroll or use arrow keys. Double-click to reset. If the trace vanishes, recalibrate in Settings. B switches between retro tones with 5% original audio and the full recording. M mutes.|点屏幕放大，拖动旋钮或用滚轮、方向键调节，双击重置。光迹消失时到设置里校准。B 切换复古音效（5% 原声）和完整原声，M 静音。|Toca el cristal para ampliar. Arrastra, usa la rueda o las flechas. Doble clic para restablecer. Recalibra en Ajustes si desaparece el trazo. B alterna sonido retro con 5 % de original y grabación completa. M silencia.|Touchez la vitre pour agrandir. Glissez, utilisez la molette ou les flèches. Double-clic pour réinitialiser. Si la trace disparaît, recalibrez dans les réglages. B alterne son rétro avec 5 % de son original et enregistrement seul. M coupe le son.|Toque no vidro para ampliar. Arraste, role ou use as setas. Clique duas vezes para redefinir. Se o traço sumir, recalibre nas configurações. B alterna som retrô com 5% do original e gravação integral. M silencia.|Tocca il vetro per ingrandire. Trascina, scorri o usa le frecce. Doppio clic per azzerare. Se la traccia sparisce ricalibra nelle impostazioni. B alterna suono retrò con 5% di originale e audio originale pieno. M silenzia.|Нажмите на стекло для увеличения. Вращайте ручки мышью, колесом или стрелками. Двойной щелчок для сброса. Если луч пропал, откалибруйте в настройках. B меняет ретрозвук с 5% записи на полную запись. M отключает звук.|ガラスをタップして拡大。ドラッグ、ホイール、矢印キーで調整、ダブルクリックでリセット。輝線が消えたら設定で再調整。Bでレトロ音＋原音5%と原音のみを切替。Mで消音。|화면을 눌러 확대합니다. 드래그, 휠, 화살표로 조정하고 더블 클릭으로 초기화합니다. 궤적이 사라지면 설정에서 보정하세요. B로 레트로 음과 원음 5% 혼합 또는 원음만 선택합니다. M은 음소거입니다.|اضغط الزجاج للتكبير. اسحب أو استخدم العجلة أو الأسهم. انقر مرتين لإعادة الضبط. عاير الجهاز في الإعدادات إذا اختفى الأثر. يبدّل B بين النغمات مع 5٪ من التسجيل والصوت الأصلي الكامل. M للكتم.|काँच दबाकर बड़ा करें। खींचें, स्क्रॉल करें या तीर दबाएँ। दो क्लिक से रीसेट करें। रेखा गायब हो तो सेटिंग्स में समायोजित करें। B से रेट्रो संग 5% मूल ध्वनि या पूरी मूल ध्वनि चुनें। M से म्यूट करें।|Büyütmek için cama dokun. Sürükle, tekerleği veya okları kullan. Çift tıkla sıfırla. İz kaybolursa ayarlardan kalibre et. B retro ses ve %5 kayıt ile tam kayıt arasında geçiş yapar. M susturur.|Ketuk kaca untuk memperbesar. Seret, gulir atau gunakan panah. Klik dua kali untuk mereset. Jika jejak hilang, kalibrasi di pengaturan. B beralih antara suara retro dengan 5% rekaman asli dan rekaman penuh. M membisukan.|Tik op het glas om in te zoomen. Sleep, scrol of gebruik pijlen. Dubbelklik om te herstellen. IJk bij een verdwenen spoor via de instellingen. B wisselt retrogeluid met 5% origineel en de volledige opname. M dempt.
trimGuide|100% is the base setting. Changes reset the ball. In manual mode press R after a fault or a second bounce.|默认值为100%。调整后重新发球。手动模式下，失误或两次落地后按 R。|100 % es el ajuste inicial. Los cambios reinician la bola. En manual pulsa R tras una falta o dos botes.|100 % est la valeur initiale. Un changement réinitialise la balle. En manuel, pressez R après une faute ou deux rebonds.|100% é o padrão. Alterações reiniciam a bola. No manual pressione R após uma falta ou dois quiques.|100% è la base. Le modifiche azzerano la palla. In manuale premi R dopo un errore o due rimbalzi.|100% — исходное значение. Изменения сбрасывают мяч. Вручную нажмите R после ошибки или двух отскоков.|標準は100%。変更するとボールが戻ります。手動時はミスか2バウンド後にRを押します。|기본값은 100%입니다. 변경 시 공이 초기화됩니다. 수동은 실수 또는 두 번 튄 뒤 R을 누르세요.|القيمة الأساسية 100٪. التغييرات تعيد الكرة. في الوضع اليدوي اضغط R بعد خطأ أو ارتدادين.|मूल मान 100% है। बदलाव से गेंद रीसेट होती है। मैनुअल मोड में गलती या दो टप्पों के बाद R दबाएँ।|Temel değer %100. Değişiklik topu sıfırlar. Elle oynarken hata veya iki sekmeden sonra R’ye bas.|Nilai awal 100%. Perubahan mereset bola. Dalam mode manual tekan R setelah kesalahan atau dua pantulan.|100% is standaard. Wijzigingen herstellen de bal. Druk bij handmatig spel na een fout of twee stuiten op R.`.split('\n').map(line=>line.split('|'));
  const table=new Map([...window.LabText,...rows].map(row=>[row[0],row]));
  let code='en';
  try {
    const saved=localStorage.getItem('tennis58-language');
    if(codes.includes(saved))code=saved;
  } catch { /* Offline play without storage. */ }
  let column=codes.indexOf(code);
  const aliases={'NET':'Netz','COURT':'Platz','NET HEIGHT':'Netzhöhe','SHIFT SERVICE':'Aufschlag wechseln','PLAYER':'Spieler','SPIELANLEITUNG':'Spielanleitung','SIMULATION':'Simulation','Zwei Spieler':'Zu zweit',
    'Vorführung':'Demo','Vorführung starten':'Demo','Gegen die KI spielen':'Gegen KI',
    'Zu zweit spielen':'Zu zweit','Spielstärke wählen':'KI-Spielstärke','Schlagwinkel':'Winkel',
    'Im Aus':'Ball im Aus','Zweiter Aufschlag':'2. Aufschlag','Verkleinern':'Gerät anzeigen',
    'Vergrößern':'Röhre vergrößern','Historisches Archiv':'Archiv','Analoge Schaltung':'Schaltung',
    'Spielstand und Schiedsrichter':'Schiedsrichter','Schiedsrichterentscheidung im Detail':'Schiedsrichter',
    'Turnier mit Schiedsrichter':'Turnier','Tennis for Two im historischen Kontext':'Archiv',
    'Turnier mit Schiedsrichter · T':'Turnier · T','TURNIER · EINZEL':'Turnier · Einzel',
    'Handgerät Spieler 1':'Spieler 1','Handgerät Spieler 2':'Spieler 2','Handgerät des KI-Gegners':'KI-Gegner',
    'Spieler 1 schlägt':'Schlag 1','Spieler 2 schlägt':'Schlag 2',
    'Drehtempo · A / D und ← / →':'Drehtempo · A / D · ← / →'};
  function t(s){
    if(!column||typeof s!=='string')return s;
    if(Object.hasOwn(aliases,s))s=aliases[s];
    s=s.replace(/\s+/g,' ');
    if(table.has(s))return table.get(s)[column];
    if(s.includes(' · '))return s.split(' · ').map(t).join(' · ');
    const m=/^(.+?)( [12]| \([A-Z]\))$/.exec(s);
    if(m)return t(m[1])+m[2];
    return s;
  }
  // Bind static text once, leaving icons, keycaps and form controls intact.
  const bindings=[];
  function bind(root){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const node=walker.currentNode, raw=node.data, key=raw.trim();
      if(!key||node.parentElement.closest('script,style,[data-copy],#languageList'))continue;
      if(table.has(key.replace(/\s+/g,' '))||Object.hasOwn(aliases,key)||/^(Spieler|Schlag) [12]$| · | \([A-Z]\)$/.test(key))
        bindings.push(()=>{node.data=raw.replace(key,t(key));});
    }
    for(const el of root.querySelectorAll('[title],[aria-label]')){
      for(const attr of ['title','aria-label']){
        const original=el.getAttribute(attr);
        if(original)bindings.push(()=>el.setAttribute(attr,t(original)));
      }
    }
    for(const el of root.querySelectorAll('[data-copy]')){
      const original=Array.from(el.childNodes);
      bindings.push(()=>{
        if(!column)el.replaceChildren(...original);
        else el.textContent=t(el.dataset.copy);
      });
    }
  }
  function apply(){
    document.documentElement.lang=code==='zh'?'zh-Hans':code;
    for(const update of bindings)update();
    const button=document.querySelector('#language');
    button.title=t('Sprache')+' · '+names[code]+' (L)';
    button.setAttribute('aria-label',button.title);
    button.querySelector('span').textContent=code.toUpperCase();
    for(const item of document.querySelectorAll('#languageList button'))
      item.setAttribute('aria-pressed',String(item.lang===code));
    document.querySelector('[data-tab="history"]').title=t('Archiv');
  }
  function init(refresh){
    const list=document.querySelector('#languageList');
    for(const lang of codes){
      const item=document.createElement('button');
      item.lang=lang;
      item.type='button';
      item.textContent=names[lang];
      item.dataset.code=lang.toUpperCase();
      item.onclick=()=>{
        code=lang;
        column=codes.indexOf(code);
        try{localStorage.setItem('tennis58-language',code);}catch{}
        apply();
        refresh();
        list.closest('dialog').close();
      };
      list.append(item);
    }
    bind(document.body);
    apply();
  }
  return {init,t,get code(){return code;},mount(root){bind(root);apply();}};
})();
