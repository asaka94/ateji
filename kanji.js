// 漢字の表。READ: 読み → 候補(先頭ほど優先)。MEAN: 漢字 → [英語の意味, 雰囲気]
// 雰囲気: n=自然 s=力強さ g=優美 w=知恵・徳
// 「す:星」のように本来の読みの一部だけを使うもの(名乗り・当て字の慣習)も含む。
(function (root) {
const READ = {};
`あ亜愛阿安|い伊依衣唯威|う宇羽雨|え恵絵江栄|お央緒桜雄|か香花佳歌嘉|き希輝貴樹葵|く久玖空紅|け恵華袈|こ湖心虎鼓
さ沙咲紗彩佐|し志詩史紫獅|す寿須珠朱素|せ世瀬星|そ素礎想|た多太汰大|ち千智知茅|つ津都月|て天手|と都斗翔兎刀
な奈那菜南|に仁虹爾|ぬ縫布|ね音祢峰|の乃野能|は葉波羽巴|ひ陽飛妃緋日|ふ風富芙扶|へ平辺|ほ穂帆保歩
ま真舞麻茉万|み美海実光未|む夢武睦霧|め芽愛女|も萌百茂桃|や弥矢也夜八|ゆ優結由友夕|よ世代依夜陽
ら良羅来楽|り理莉里梨利|る瑠流琉留|れ玲麗礼怜|ろ路露呂朗|わ和輪環|ん音
が雅賀芽牙|ぎ義儀祇|ぐ具倶|げ夏牙|ご悟護吾瑚五|ざ座紗沙|じ慈治路児|ず珠寿津図|ぜ瀬是|ぞ蔵
だ大舵陀|で伝出弟|ど努度土|ば芭馬羽葉|び美琵|ぶ武舞葡|べ辺部|ぼ慕帆菩|ぱ波羽葉|ぴ妃陽比|ぷ風富歩|ぺ平|ぽ歩帆保
きゃ伽|きゅ究宮|きょ京巨|しゃ紗舎写|しゅ朱珠守|しょ翔渚書|ちゃ茶|ちゅ宙忠|ちょ蝶|じゃ社蛇|じゅ樹珠寿|じょ城叙女|りゅ琉龍隆|りょ涼諒|ひゃ百
きゅう究宮久|きょう京響|しゅう秀修|しょう翔祥昇|ちゅう宙忠|ちょう蝶|じゅう重|じょう城丈|りゅう龍隆琉|りょう涼諒遼|しゅん駿春俊|じゅん純潤順
あい愛藍|あお蒼碧|あき秋明晶|あさ朝麻|あん杏安|あや綾彩|あま天|あり有|いく郁育|いち一|いん韻|うみ海|うん雲|えい英瑛永|えん園円縁|おう桜旺凰王|おと音|おん音恩
かい海櫂快|かず和|かつ勝|かん環冠莞|がく楽岳学|がん岩|きく菊|きん金欣|ぎん銀|くう空|くに国|くん薫|ぐん群|けい慧圭蛍景|けん剣賢健|げん源玄|こう光煌幸|こん紺|ごう豪剛|ごん厳
さい彩才|さき咲|さく朔|さち幸|さと聡里|さん燦山|ざん山|しん心真森新|じん仁陣|しず静|しま島|しろ白城|すい翠水|すず鈴涼|すみ澄|せい星聖誠清|せん泉仙|ぜん善禅|そう蒼奏颯|そら空|そん尊
たい泰大|たか鷹高|たき滝|たく拓琢|たけ岳竹武|たま珠玉|たん丹|だい大|だん暖|ちん珍|つき月|つる鶴|てい帝禎貞|てつ哲鉄|てん天典|てる照輝|でん伝殿|とう桃塔|とき時|とし俊寿|とみ富|とも友朋智|とら虎|とん敦|どう道童
なお直尚|なつ夏|なみ波|なん南|にし西|にん忍|ねん念年|のぶ信|のり典紀|のん音|はな花華|はる春晴遥|はん帆範|ばん磐万|ぱん帆|ひめ姫|ひろ寛洋広|ひと仁|ひん品|びん敏|ふう風楓|ふく福|ふじ藤|ぶん文|ほう鳳宝|ほし星|ほん本|ぽん本
まい舞|まき槙|まさ雅正|まつ松|まる丸|まん満万|みき幹|みち道|みつ光|みん民|みや宮雅|みね峰|めい明|もり森守杜|もん紋門|やす康|やま山|ゆう優悠勇|ゆき雪幸|ゆめ夢|ゆみ弓|よう陽葉洋|よし義佳吉
らい雷来頼|らく楽|らん蘭嵐藍|りく陸|りん凛鈴琳|りつ律|るい類塁|れい麗玲礼怜|れん蓮恋廉|ろう朗|ろく六|ろん論|わん湾|わか若
さくら桜|ひかり光|あきら明晶|みどり翠|かえで楓|つばさ翼|いずみ泉|あおい葵|こころ心|ちから力|たから宝|かおる薫|すばる昴|まこと誠|のぞみ望`
  .split(/[|\n]/).forEach(e => { const m = e.match(/^([ぁ-ん]+)(.+)$/); READ[m[1]] = [...m[2]]; });

const MEAN = {};
`亜 next, Asia g|愛 love g|阿 hillside n|安 peace w|伊 this one; Italy g|依 to rely on w|衣 robe g|唯 the one and only w|威 dignity s|宇 universe, eaves n|羽 feather n|雨 rain n|恵 blessing w|絵 picture g|江 inlet n|栄 glory s|央 centre s|緒 thread, bond g|桜 cherry blossom n|雄 hero s
香 fragrance g|花 flower n|佳 excellent g|歌 song g|嘉 joyful, praised w|希 hope w|輝 radiance s|貴 noble s|樹 tree n|葵 hollyhock n|久 lasting w|玖 black jewel g|空 sky n|紅 crimson g|華 splendour, blossom g|袈 monk's robe w|湖 lake n|心 heart w|虎 tiger s|鼓 drum s
沙 fine sand n|咲 to bloom n|紗 silk gauze g|彩 colour g|佐 to help w|志 purpose w|詩 poetry g|史 history w|紫 violet g|獅 lion s|寿 long life w|須 necessary w|珠 pearl g|朱 vermilion g|素 pure, plain g|世 world w|瀬 rapids n|星 star n|礎 cornerstone s|想 thought w
多 abundant n|太 great, stout s|汰 to select w|大 big s|千 thousand s|智 wisdom w|知 knowledge w|茅 silver grass n|津 harbour n|都 capital city g|月 moon n|天 heaven n|手 hand s|斗 Big Dipper n|翔 to soar s|兎 rabbit n|刀 sword s
奈 crabapple tree n|那 that, graceful g|菜 greens n|南 south n|仁 compassion w|虹 rainbow n|爾 you w|縫 to sew g|布 cloth g|音 sound g|祢 shrine priest w|峰 mountain peak n|乃 classical "of" g|野 open field n|能 ability s|葉 leaf n|波 wave n|巴 swirling comma crest s
陽 sunlight n|飛 to fly s|妃 princess g|緋 scarlet g|日 sun n|風 wind n|富 wealth s|芙 lotus n|扶 to support w|平 calm w|辺 shore, edge n|穂 ear of grain n|帆 sail n|保 to protect w|歩 to walk w
真 truth w|舞 dance g|麻 hemp n|茉 jasmine n|万 ten thousand s|美 beauty g|海 sea n|実 fruit, reality n|光 light n|未 yet to come w|夢 dream g|武 warrior s|睦 harmony w|霧 mist n|芽 sprout n|女 woman g|萌 to bud n|百 hundred s|茂 lush n|桃 peach n
弥 more and more w|矢 arrow s|也 classical "to be" w|夜 night n|八 eight s|優 gentle, excellent g|結 to tie, bond w|由 reason w|友 friend w|夕 evening n|代 generation w|良 good w|羅 fine silk g|来 to come w|楽 joy, music g
理 reason, truth w|莉 jasmine n|里 home village n|梨 pear n|利 advantage s|瑠 lapis lazuli g|流 flow n|琉 gemstone blue g|留 to stay w|玲 chime of jewels g|麗 lovely g|礼 courtesy w|怜 wise w|路 path w|露 dew n|呂 musical tone g|朗 cheerful, clear w|和 harmony; Japan w|輪 ring g|環 ring, circle g
雅 elegance g|賀 celebration w|牙 fang s|義 justice s|儀 ceremony w|祇 god of the earth w|具 to be equipped s|倶 together w|夏 summer n|悟 enlightenment w|護 to guard s|吾 I, myself s|瑚 coral n|五 five s|座 seat; constellation n|慈 mercy w|治 to govern s|児 child g|図 drawing g|是 right, just w|蔵 storehouse s
舵 rudder s|陀 as in "Buddha" w|伝 to pass on; legend w|出 to set out s|弟 younger brother, disciple w|努 effort s|度 degree; times w|土 earth n|芭 plantain; as in the poet Basho n|馬 horse s|琵 biwa lute g|葡 grape n|部 section, guild w|慕 to yearn for g|菩 bodhi tree w|比 to compare w
伽 storytelling; incense g|究 to master w|宮 palace, shrine g|京 capital, Kyoto g|巨 giant s|舎 dwelling w|写 to depict g|守 to protect s|渚 beach n|書 calligraphy g|茶 tea g|宙 cosmos n|忠 loyalty w|蝶 butterfly n|社 shrine w|蛇 snake (lucky) s|城 castle s|叙 to tell w|龍 dragon s|隆 prosperity s|涼 cool breeze n|諒 understanding w
響 resonance g|秀 excellence w|修 to master w|祥 good omen w|昇 to rise s|重 layered, weighty s|丈 stature s|遼 far-off n|駿 swift horse s|春 spring n|俊 brilliant w|純 purity g|潤 moisture, lustre g|順 smooth order w
藍 indigo g|蒼 deep blue n|碧 jade green g|秋 autumn n|明 bright n|晶 crystal g|朝 morning n|杏 apricot n|綾 woven silk g|有 to have w|郁 rich fragrance g|育 to nurture w|一 one s|韻 rhyme g|雲 cloud n|英 brilliance; England w|瑛 crystal glow g|永 eternity w|園 garden n|円 circle w|縁 fate, connection w|旺 flourishing s|凰 phoenix s|王 king s|恩 gratitude w
櫂 oar s|快 delight g|勝 victory s|冠 crown s|莞 smiling softly g|岳 great mountain n|学 learning w|岩 rock s|菊 chrysanthemum n|金 gold s|欣 joy g|銀 silver g|国 country s|薫 fragrant breeze g|群 crowd, flock n|慧 insight w|圭 jade tablet g|蛍 firefly n|景 scenery n|剣 sword s|賢 wise w|健 healthy s|源 source, spring n|玄 mystery w|煌 glittering s|幸 happiness w|紺 navy blue g|豪 magnificent s|剛 strength s|厳 solemn s
才 talent w|朔 new moon n|聡 quick-witted w|燦 brilliant g|山 mountain n|森 forest n|新 new s|陣 battle camp s|静 quiet g|島 island n|白 white g|翠 jade green, kingfisher n|水 water n|鈴 bell g|澄 clear, serene g|聖 holy w|誠 sincerity w|清 pure g|泉 spring n|仙 mountain sage w|善 goodness w|禅 Zen w|奏 to play music g|颯 brisk wind n|尊 revered w
泰 calm, great w|鷹 hawk s|高 high s|滝 waterfall n|拓 to pioneer s|琢 to polish a gem w|竹 bamboo n|玉 jewel g|丹 cinnabar red g|暖 warm g|珍 rare treasure g|鶴 crane n|帝 emperor s|禎 good fortune w|貞 faithful w|哲 philosophy w|鉄 iron s|典 classic text w|照 to shine s|殿 palace hall s|塔 tower s|時 time w|朋 companion w|敦 warm-hearted w|道 the way w|童 child g
直 honest w|尚 esteemed w|西 west n|忍 endurance; ninja s|念 deep thought w|年 year w|信 trust w|紀 chronicle w|晴 clear sky n|遥 distant g|範 model, example w|磐 bedrock s|姫 princess g|寛 generous w|洋 ocean n|広 wide n|品 grace, refinement g|敏 keen, agile s|楓 maple n|福 good fortune w|藤 wisteria n|文 writing w|鳳 phoenix s|宝 treasure g|本 origin; book w
槙 evergreen tree n|正 right, true w|松 pine n|丸 round w|満 full s|幹 tree trunk s|民 the people w|杜 sacred grove n|紋 family crest s|門 gate s|康 good health w|悠 unhurried g|勇 courage s|雪 snow n|弓 bow s|吉 good luck w|雷 thunder s|頼 trust s|蘭 orchid n|嵐 storm s|陸 land n|凛 dignified s|琳 jewel g|律 rhythm, law w|類 kind, kin w|塁 fortress s|蓮 lotus n|恋 romance g|廉 integrity w|六 six s|論 reasoning w|湾 bay n|若 youth g
翼 wing s|力 power s|昴 the Pleiades n|望 wish w`
  .split(/[|\n]/).forEach(e => { const m = e.match(/^(.) (.+) ([nsgw])$/); MEAN[m[1]] = [m[2], m[3]]; });

root.KANJI = { READ, MEAN };
})(typeof window === 'undefined' ? globalThis : window);
