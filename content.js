/* fixed content */
var MILES=[
 {t:'دوّروا على قابلة (Hebamme) وسجّلوا',a:8,b:12},
 {t:'الإيكو الأول (Ultraschall 1)',a:9,b:12},
 {t:'الإيكو المفصّل الثاني (Ultraschall 2)',a:19,b:22},
 {t:'فحص سكر الحمل (Zuckertest)',a:24,b:28},
 {t:'التسجيل بمشفى الولادة',a:28,b:34},
 {t:'الإيكو الثالث (Ultraschall 3)',a:29,b:32},
 {t:'شنطة المشفى جاهزة',a:34,b:36}
];
var QSUG=['هل كل شي طبيعي؟ شفتي النبض؟','شو التحاليل الجاية؟','شو الفيتامينات والجرعة؟','شو آكل وشو لأ؟','شو أعمل إذا غثيان؟','إمتى الموعد الجاي؟','إمتى نسجّل عالقابلة والمشفى؟','موضوع الشغل: شو رأيك بمنع الشغل؟'];
var LINKS=[
 ['Elterngeld',[['حاسبة Elterngeld','https://familienportal.de/familienportal/rechner-antraege/elterngeldrechner'],['طلب Elterngeld أونلاين','https://familienportal.de/familienportal/rechner-antraege/elterngeld-online-beantragen-127692'],['وزارة الأسرة: Elterngeld','https://www.bmbfsfj.bund.de/Elterngeld'],['ElterngeldDigital','https://www.elterngeld-digital.de']]],
 ['قابلة (Hebamme)',[['قائمة التأمين الصحي','https://www.gkv-spitzenverband.de/service/hebammenliste/hebammenliste.jsp'],['ammely','https://www.ammely.de'],['kindaling','https://www.kindaling.de']]],
 ['مشافي الولادة',[['كل مشافي هامبورغ حسب المستوى','https://www.hamburg.de/politik-und-verwaltung/behoerden/sozialbehoerde/themen/gesundheit/krankenhaus/geburtskliniken-33622'],['Bundes-Klinik-Atlas','https://www.bundes-klinik-atlas.de'],['krankenhaus.de هامبورغ','https://www.krankenhaus.de/hamburg/geburt-normale-entbindung']]],
 ['طبيب أطفال',[['Terminservice 116117','https://www.116117.de'],['arzt-auskunft','https://arzt-auskunft.de']]],
 ['حمل وولادة بهامبورغ',[['hamburg.de: Schwangerschaft und Geburt','https://www.hamburg.de/service/schwangerschaft-und-geburt']]],
 ['الشغل وحماية الأمومة',[['Amt für Arbeitsschutz: Mutterschutz','https://www.hamburg.de/mutterschutz'],['§10 تقييم المخاطر','https://www.gesetze-im-internet.de/muschg_2018/__10.html'],['§13 منع شغل من الشركة','https://www.gesetze-im-internet.de/muschg_2018/__13.html'],['§16 منع شغل فردي (شهادة)','https://www.gesetze-im-internet.de/muschg_2018/__16.html'],['استشارة قانونية رخيصة (ÖRA)','https://www.hamburg.de/politik-und-verwaltung/behoerden/sozialbehoerde/einrichtungen/oera'],['نقابة Verdi','https://www.verdi.de']]]
];
var PHRASES=[
 ['طلب منع الشغل الفردي من الدكتورة','Bitte stellen Sie ein ärztliches Zeugnis über ein individuelles Beschäftigungsverbot (§ 16 MuSchG) aus und schreiben Sie die Gründe auf: Mein Arbeitsplatz ([Tätigkeiten eintragen, z. B. langes Stehen, schweres Heben]) gefährdet mich und das Kind.'],
 ['طلب تقييم مخاطر من الشركة','Bitte führen Sie eine Gefährdungsbeurteilung für meinen Arbeitsplatz nach § 10 MuSchG durch und teilen Sie mir das Ergebnis schriftlich mit. Wenn der Arbeitsplatz nicht sicher gestaltet werden kann, bitte prüfen Sie ein betriebliches Beschäftigungsverbot nach § 13 MuSchG.'],
 ['بخصوص الـ Minusstunden','Die Minusstunden sind entstanden, weil der Dienstplan weniger Stunden vorgesehen hat als in meinem Arbeitsvertrag stehen. Ich habe diese Stunden nicht abgelehnt. Bitte buchen Sie keine Minusstunden und ziehen Sie nichts von meinem Urlaub ab. Bitte schicken Sie mir eine schriftliche Aufstellung meiner Stunden.']
];
