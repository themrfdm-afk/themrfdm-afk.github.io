// THE BINDER. Every rule is a short version of something in the school's published guide.
// rules: key -> text. ok: things the guide explicitly allows (the traps).
var BINDER = {
  benson: { name: 'Omaha Benson', c: '#00704a', rules: {
    right: 'The bunny always faces right.',
    above: 'The bunny goes above the name. Never below it, never alone.',
    bunny: 'No replacing the bunny with different bunnies.',
    color: 'No switching colors. The palette is kelly green, gray, black and white.',
    tilt: 'No tipping, rotating or adding shadows.',
    font: 'No changing the fonts in the logo.' }, ok: ['One-color black is an approved version.', 'The Benson name can appear without the bunny.'] },
  crete: { name: 'Crete', c: '#c8102e', rules: {
    flip: 'Don\'t flip the cardinal head.',
    line: 'The horizontal line under CRETE stays.',
    big: 'Don\'t enlarge the cardinal head.',
    type: 'Don\'t change the color of the type.' }, ok: ['On dark backgrounds, the cardinal gets a white outline and the type goes white.', 'Tumblers are fine.'] },
  adams: { name: 'Adams Central', c: '#002147', rules: {
    color: 'No changing colors: no orange Patriots, no gray monograms.',
    font: 'Typed text is set in Prompt. Nothing else.',
    art: 'The "Patriots" script and slab are artwork. Don\'t type them in a lookalike font.',
    size: 'The AC monogram is never less than half an inch wide.',
    fx: 'No shadows, gradients, outlines or effects.' }, ok: ['The script is meant for shirts, spirit wear and throwbacks.', 'On red, the monogram turns navy with a white outline.'] },
  hem: { name: 'Hemingford', c: '#bf1100', rules: {
    biz: 'Business and academic mail gets the Shield, not the Bobcat.',
    left: 'Logos face left.',
    alfa: 'Alfa Slab One is for activities and athletics only.',
    solid: 'One-color bobcats are for when color isn\'t available. Never the main logo on apparel or signs.',
    squish: 'Don\'t stretch or distort the logo.' }, ok: ['The red H works for business and athletics.', 'The Shield may be used for activities too.'] },
  westside: { name: 'Westside', c: '#a50d26', rules: {
    first: 'First mention of the district: "Westside Community Schools."',
    later: 'After the first mention, the district is "WCS."',
    high: 'After its full name, the high school is "WHS."',
    tag: 'Drop the tagline if the logo text is 1½ inches wide or less.' }, ok: ['The middle school is WMS.', 'Full-color and one-color logos can both go on photos, if they\'re readable.'] },
  pius: { name: 'Pius X', c: '#046a38', rules: {
    x: 'Every reference includes the X. First, second and beyond.',
    gap: 'Nothing goes between "Pius" and "X."',
    say: 'Out loud, X is "the Tenth."',
    bg: 'The logo only goes on white, gray or black.',
    mod: 'The logo is used only as it appears, without changes.' }, ok: ['The logo may go black and white if the whole page is black and white.', 'The mascot is the Thunderbolts.'] },
  np: { name: 'North Platte', c: '#1b58c6', rules: {
    squish: 'Don\'t "squish" the logos. Keep the original proportions.',
    clash: 'No clashing background colors or patterns.',
    crop: 'Don\'t crop or overlap the marks.',
    font: 'Any typeface besides Bebas Neue and Open Sans needs approval.' }, ok: ['Changing a logo\'s color or opacity is acceptable.', 'Approved alternate fonts are welcome on apparel.'] },
  sb: { name: 'Scottsbluff', c: '#b5121b', rules: {
    old: 'The old oval logo is not acceptable.',
    color: 'No color changes to the district logo.',
    whole: 'The district logo is one piece. Don\'t swap or remove its parts.' }, ok: ['The logo may be reversed, or run in one color, black or white, on a contrasting background.', 'Activities may use the paw and the Block S.'] },
  norf: { name: 'Norfolk', c: '#500000', rules: {
    color: 'Maroon and white, with gray and black accents. Do not vary.',
    logo: 'No other panther or school logos.',
    font: 'Use the recommended fonts: Arial, Times New Roman, Cambria, Tahoma, Calibri or Century Schoolbook.' }, ok: ['PMS 505 may stand in if the printer can\'t mix Aggie Maroon.', 'Wall paint has its own formula: DS0574.'] },
  col: { name: 'Columbus', c: '#6f2c3f', rules: {
    skew: 'No stretching or skewing.',
    color: 'Don\'t alter the colors of the logo.',
    fx: 'Shadows and effects need marketing approval.',
    size: 'The primary C is never less than 1 inch wide.',
    script: 'The Bean Sprout DNA script needs marketing approval.' }, ok: ['The C and the schooner both come in one-color and reversed versions.', 'PMS 505 is the school maroon.'] },
  arch: { name: 'Archangels Catholic', c: '#1a3b7b', rules: {
    fade: 'Don\'t change the transparency of the logo.',
    tilt: 'Don\'t rotate the logo.',
    crop: 'Don\'t crop the logo.',
    clip: 'No clipart or cartoons, ever.',
    crest: 'The crest by itself needs approval from the Advancement Office.',
    font: 'Don\'t use different fonts with the logo.' }, ok: ['All black, all blue, all white and two-tone gold are approved.'] },
  berg: { name: 'Bergan Catholic', c: '#238552', rules: {
    jersey: 'The main jersey color is green, black or white. Gold and gray are accents only.',
    face: 'Logos never go over faces or objects in photos.',
    evo: 'Evogria is only for the school name in logos and headers.' }, ok: ['Gold or gray lettering on a jersey is fine.', 'There are separate school and sports logos: the Knight and the B.'] },
  bryan: { name: 'Omaha Bryan', c: '#295135', rules: {
    place: 'The bear goes above or to the left of the name. Don\'t rearrange.',
    tilt: 'The bear head is always straight. No tipping, no shadows.',
    color: 'No switching colors. Forest green and gold.',
    font: 'No changing the fonts in the logo.',
    size: 'The full logo is never less than 1½ inches long.' }, ok: ['The B Claw comes in solid gold.'] },
  burke: { name: 'Omaha Burke', c: '#5c4f33', rules: {
    old: 'No older versions of the logo.',
    dog: 'No replacing the bulldog with different bulldog art.',
    color: 'No switching colors.',
    font: 'No changing the fonts.' }, ok: ['The bulldog can appear with the name stacked or side by side.'] },
  bv: { name: 'Omaha Buena Vista', c: '#7a0306', rules: {
    level: 'The bison stays level. No tipping, rotating or drop shadows.',
    art: 'No different bison art.',
    color: 'No switching colors.',
    font: 'No changing the fonts.',
    size: 'The logo is at least 1 inch tall.' }, ok: ['Gray may stand in for metallic silver.', 'One-color black is approved.'] },
  fair: { name: 'Fairbury', c: '#a72d2a', rules: {
    dark: 'No dark logo on a dark background without the white outline.',
    fx: 'No shadows, glows or unapproved shapes behind the logo.',
    squish: 'Don\'t stretch or distort the logo.',
    color: 'No colors outside the approved palette.' }, ok: ['A crimson-and-gold version of the logo is approved.', 'Both the Jeffs and the Lady Jeffs have their own logos.'] },
  gi: { name: 'Grand Island', c: '#5C2D91', rules: {
    palm: 'Only the official palm tree design. No other palm trees.',
    angle: 'No angling, flipping, rotating, squishing or stretching.',
    color: 'Don\'t recolor a logo. Use only the versions the district provides.',
    size: 'Logos are at least 1.5 inches wide.',
    proof: 'Always request a proof when ordering branded items.' }, ok: ['The GI comes in purple and gold, all gold, purple outline and black.', 'Revue Italic is for activities and clubs.'] }
};

// Shifts: which schools land on the desk in each quarter. Q4 is everybody, with no binder.
var SHIFTS = [
  { time: 150, schools: ['benson', 'crete', 'adams', 'hem'] },
  { time: 150, schools: ['westside', 'pius', 'np', 'sb', 'norf'] },
  { time: 140, schools: ['col', 'arch', 'berg', 'bryan', 'burke', 'bv', 'fair', 'gi'] },
  { time: 130, schools: null }
];

// CASES. k = what it is, r = the rule it breaks (0 = approve it), why = the ruling.
// img/fx/bg drive the picture. rows = order form lines. Our own altered art follows a written rule.
var CASES = [
  // Benson
  { s: 'benson', k: 'sign', img: 'ben_ok', bg: '#fff', line: 'Home of the Mighty Bunnies', from: 'Booster club', r: 0, why: 'Bunny on top, facing right, standing straight. Perfect.' },
  { s: 'benson', k: 'sign', img: 'ben_ok', fx: 'flip', bg: '#fff', line: 'Parking this way ←', from: 'Parking crew', r: 'right', why: 'Somebody mirrored it to match the arrow. The bunny faces right, even when parking is left.' },
  { s: 'benson', k: 'jersey', fill: '#fff', trim: '#00704a', num: '19', img: 'ben_head', from: 'Team manager', r: 'above', why: 'The bunny can\'t go out alone. It belongs above the Benson name.' },
  { s: 'benson', k: 'banner', img: 'ben_bad_mascot', bg: '#fff', line: 'Welcome, freshmen!', from: 'Welcome committee', r: 'bunny', why: 'Adorable. Also a different bunny.' },
  { s: 'benson', k: 'order', img: 'ben_black', item: 'Photocopied programs, 400', rows: [['Ink', 'Black only'], ['Logo', 'One-color'], ['Background', 'White paper']], from: 'Activities office', r: 0, why: 'One-color black is an approved version.' },
  { s: 'benson', k: 'banner', img: 'ben_bad_re', bg: '#fff', line: 'Senior Night', from: 'Parent group', r: 'above', why: 'The name jumped over the bunny. Bunny goes on top.' },
  { s: 'benson', k: 'order', img: 'ben_bad_font', item: 'Window decals, 250', rows: [['Ink', 'PMS 356'], ['Logo', '"Cleaned up" by our printer'], ['Width', '5 inches']], from: 'Booster club', r: 'font', why: 'PMS 356 is right, but the printer "cleaned up" the lettering into new fonts.' },
  // Crete
  { s: 'crete', k: 'sign', img: 'crete_ok', bg: '#fff', line: 'Go Cards', from: 'Booster club', r: 0, why: 'Cardinal right, black type, red line. All present.' },
  { s: 'crete', k: 'sign', img: 'crete_bad_norule', bg: '#fff', line: 'Go Cards', from: 'Booster club', r: 'line', why: 'The thin red line under CRETE is gone. Good eye if you caught it.' },
  { s: 'crete', k: 'banner', img: 'crete_bad_flip', bg: '#fff', line: 'District Champions', from: 'Banner shop', r: 'flip', why: 'The cardinal is looking the wrong way.' },
  { s: 'crete', k: 'letter', img: 'crete_bad_red', head: 'Winter sports schedule', body: 'Doors open one hour before the first game. Season passes are available in the main office.', from: 'Front office', r: 'type', why: 'The type went red and the line went black. The type stays black.' },
  { s: 'crete', k: 'banner', img: 'crete_bad_big', bg: '#fff', line: 'Beware of bird', from: 'Student section', r: 'big', why: 'The cardinal has been eating. Its head can\'t be enlarged.' },
  { s: 'crete', k: 'mug', img: 'crete_black', fill: '#231f20', from: 'Booster club', r: 0, why: 'White outline on a dark background is correct, and yes, tumblers are in the guide.' },
  // Adams Central
  { s: 'adams', k: 'jersey', fill: '#c8102e', trim: '#fff', num: '24', img: 'ac_navyred', from: 'Team manager', r: 0, why: 'On red, the monogram goes navy with a white outline. By the book.' },
  { s: 'adams', k: 'jersey', fill: '#c8102e', trim: '#002147', num: '', img: 'ac_script_red', from: 'Spirit shop', r: 0, why: 'The script was made for shirts and spirit wear.' },
  { s: 'adams', k: 'order', img: 'ac_head', item: 'Booster flyers, 300', rows: [['Headline', 'Prompt Bold'], ['Body text', 'Open Sans'], ['Red', 'PMS 193']], from: 'Booster club', r: 'font', why: 'So close. The body text is Open Sans, and the only font is Prompt.' },
  { s: 'adams', k: 'order', img: 'ac_head', item: 'Golf ball imprint, 12 dozen', rows: [['Logo', 'AC monogram'], ['Width', '3/8 inch'], ['Red', 'PMS 193']], from: 'Golf boosters', r: 'size', why: 'Three-eighths is under the half-inch minimum.' },
  { s: 'adams', k: 'banner', img: 'ac_bad_gray', bg: '#fff', line: 'Alumni Weekend', from: 'Alumni group', r: 'color', why: '"No gray monograms." It\'s practically on a plaque.' },
  { s: 'adams', k: 'sign', typed: 'Patriots', typeFont: "'Pacifico', cursive", bg: '#fff', line: 'Hoodies on sale now', from: 'Spirit shop', r: 'art', why: 'That\'s a lookalike font. The Patriots script is finished artwork, not something you type.' },
  { s: 'adams', k: 'sign', img: 'ac_combo', fx: 'shadow', bg: '#fff', line: 'Concessions', from: 'Concessions crew', r: 'fx', why: 'The logo picked up a drop shadow. No effects.' },
  { s: 'adams', k: 'order', img: 'ac_head', item: 'Schedule cards, 1,000', rows: [['Type', 'Prompt, all weights'], ['Red', 'PMS 193'], ['Navy', 'PMS 282'], ['Monogram', '3/4 inch']], from: 'Activities office', r: 0, why: 'Right font, right Pantones, big enough.' },
  // Hemingford
  { s: 'hem', k: 'letter', img: 'hem_head', head: 'Official transcript enclosed', body: 'Please find the requested records attached. Contact the office with any questions.', from: 'Registrar', r: 'biz', why: 'The Bobcat doesn\'t do paperwork. Transcripts get the Shield.' },
  { s: 'hem', k: 'letter', img: 'hem_shield', head: 'Official transcript enclosed', body: 'Please find the requested records attached. Contact the office with any questions.', from: 'Registrar', r: 0, why: 'Academic mail, Shield on top. Correct.' },
  { s: 'hem', k: 'letter', img: 'hem_h', head: 'Notice of board meeting', body: 'The regular meeting will be held Monday evening in the library. The public is welcome.', from: 'Business office', r: 0, why: 'The red H is allowed for business and athletics.' },
  { s: 'hem', k: 'jersey', fill: '#fff', trim: '#bf1100', num: '8', img: 'hem_bad_flip', from: 'Uniform supplier', r: 'left', why: 'It\'s facing right. Hemingford looks left, as a nod to its history.' },
  { s: 'hem', k: 'jersey', fill: '#fff', trim: '#bf1100', num: '8', img: 'hem_head', from: 'Uniform supplier', r: 0, why: 'Red bobcat, facing left, on a uniform. That\'s its whole job.' },
  { s: 'hem', k: 'jersey', fill: '#fff', trim: '#111', num: '', img: 'hem_solid', from: 'T-shirt vendor', r: 'solid', why: 'One-color bobcats aren\'t the main logo on apparel. Red leads.' },
  { s: 'hem', k: 'letter', img: 'hem_shield', head: 'Budget hearing notice', headFont: "'Alfa Slab One', serif", body: 'A hearing on the proposed budget will be held in the board room. Copies are available on request.', from: 'Business office', r: 'alfa', why: 'Right logo, wrong headline. Alfa Slab One is only for activities.' },
  { s: 'hem', k: 'banner', img: 'hem_shield', bg: '#fff', line: 'Speech Meet Today', from: 'Speech team', r: 0, why: 'The Bobcat is preferred for activities, but the Shield is allowed.' },
  // Westside
  { s: 'westside', k: 'clip', hed: 'Board approves calendar', body: 'Westside Community Schools approved its calendar for next year on Monday. WCS will start classes in August, and WMS will host orientation.', from: 'Press release', r: 0, why: 'Full name first, then WCS. WMS is the middle school.' },
  { s: 'westside', k: 'clip', hed: 'District adds robotics class', body: 'WCS will offer a new robotics class this fall, the district said. Westside Community Schools expects 40 students to enroll.', from: 'Press release', r: 'first', why: 'It\'s backward. The full name goes first, and WCS comes after.' },
  { s: 'westside', k: 'clip', hed: 'Warriors win opener', body: 'Westside High School won its season opener Friday. Westside High plays again next week, and tickets are on sale now.', from: 'Newsletter', r: 'high', why: 'On second reference it\'s WHS, not "Westside High."' },
  { s: 'westside', k: 'clip', hed: 'Warriors win opener', body: 'Westside High School won its season opener Friday. WHS plays again next week, and tickets are on sale now.', from: 'Newsletter', r: 0, why: 'Full name, then WHS. Clean copy.' },
  { s: 'westside', k: 'order', img: 'wes_full', item: 'Staff pens, 500', rows: [['Logo', 'Vertical, with tagline'], ['Logo text width', '1 inch'], ['Red', 'PMS 186']], from: 'Front office', r: 'tag', why: 'At 1½ inches or less, the tagline comes off.' },
  { s: 'westside', k: 'order', img: 'wes_full', item: 'Lobby banner', rows: [['Logo', 'Vertical, with tagline'], ['Logo text width', '30 inches'], ['Red', 'PMS 186']], from: 'Front office', r: 0, why: 'Plenty of room for "Community, Innovation, Excellence."' },
  { s: 'westside', k: 'clip', hed: 'Open house set for Tuesday', body: 'Westside Community Schools will hold an open house Tuesday. Westside Schools staff will give tours of the building.', from: 'Press release', r: 'later', why: 'After the first mention, the district is WCS.' },
  // Pius X
  { s: 'pius', k: 'mic', body: '"And now, taking the court, your Pius the Tenth Thunderbolts!"', from: 'PA announcer', r: 0, why: 'X is "the Tenth." Give that announcer a raise.' },
  { s: 'pius', k: 'mic', body: '"Now at guard for Pius Ex, a 5-foot-10 junior, number 12!"', from: 'PA announcer', r: 'say', why: 'It\'s "the Tenth," after Pope Pius X. Not "Ex."' },
  { s: 'pius', k: 'clip', hed: 'Bolts roll in second half', body: 'Pius X pulled away in the third quarter Friday. Pius made nine 3-pointers and never trailed after halftime.', from: 'Sports desk', r: 'x', why: 'The second reference dropped the X. Every mention needs it.' },
  { s: 'pius', k: 'clip', hed: 'Bolts roll in second half', body: 'Pius X pulled away in the third quarter Friday. Pius X made nine 3-pointers and never trailed after halftime.', from: 'Sports desk', r: 0, why: 'Pius X every single time. It feels repetitive because it\'s correct.' },
  { s: 'pius', k: 'sign', typed: 'PIUS-X', typeFont: 'Prompt, sans-serif', bg: '#fff', ink: '#046a38', line: 'Thunderbolts', from: 'Booster club', r: 'gap', why: 'That hyphen has to go. Nothing sits between Pius and X.' },
  { s: 'pius', k: 'banner', img: 'pius', bg: '#ffd100', line: 'Go Bolts', from: 'Student council', r: 'bg', why: 'Gold is a school color, but the logo can only sit on white, gray or black.' },
  { s: 'pius', k: 'banner', img: 'pius', bg: '#d4d7da', line: 'Go Bolts', from: 'Student council', r: 0, why: 'Gray is one of the three approved backgrounds.' },
  // North Platte
  { s: 'np', k: 'banner', img: 'np_circle', fx: 'fade', bg: '#fff', line: 'Strategic Plan 2026', from: 'District office', r: 0, why: 'Nearly everyone else bans this. North Platte says changing color or opacity is acceptable.' },
  { s: 'np', k: 'jersey', fill: '#fff', trim: '#111', num: '', img: 'np_block', fx: 'gray', from: 'Screen printer', r: 0, why: 'A trap! North Platte allows color changes, especially for screen printing.' },
  { s: 'np', k: 'banner', img: 'np_circle', fx: 'squish', bg: '#fff', line: 'Open House', from: 'Parent group', r: 'squish', why: 'The guide\'s own word for this is "squish." Don\'t.' },
  { s: 'np', k: 'sign', img: 'np_circle', bg: '#ea3829', line: 'Vote Tuesday', from: 'Community group', r: 'clash', why: 'On bright red it clashes. The guide crosses out this very combination.' },
  { s: 'np', k: 'sign', img: 'np_dog', bg: '#fff', line: 'Bulldog Country', from: 'Booster club', r: 0, why: 'The bulldog is one of four approved marks.' },
  { s: 'np', k: 'order', img: 'np_full', item: 'Staff newsletter', rows: [['Headlines', 'Bebas Neue'], ['Body text', 'Papyrus'], ['Approval', 'None on file']], from: 'Staff member', r: 'font', why: 'Papyrus needs approval from the Director of Communications. Good luck.' },
  { s: 'np', k: 'order', img: 'np_block', item: 'Homecoming shirts, 350', rows: [['Headline', 'Old-time western font'], ['Approval', 'Signed by Communications'], ['Blue', '#1B58C6']], from: 'Student council', r: 0, why: 'Odd fonts are fine on apparel with approval, and the approval is signed.' },
  { s: 'np', k: 'sign', img: 'np_block', crop: 1, bg: '#fff', line: 'Tailgate here', from: 'Tailgate crew', r: 'crop', why: 'The edge of the NP has been cut off. No cropping.' },
  // Scottsbluff
  { s: 'sb', k: 'letter', img: 'sb_old', head: 'Summer meal program', body: 'Free lunches will be served weekdays in the commons. No registration is needed.', from: 'Forgotten filing cabinet', r: 'old', why: 'The oval retired years ago. Shred the rest of that drawer.' },
  { s: 'sb', k: 'letter', img: 'sb_alter', head: 'Enrollment is open', body: 'Forms for next school year are available at each building. Please return them by Friday.', from: 'Volunteer designer', r: 'whole', why: 'A bearcat head replaced the two graduates. The logo stays whole.' },
  { s: 'sb', k: 'letter', img: 'sb_dist', head: 'Enrollment is open', body: 'Forms for next school year are available at each building. Please return them by Friday.', from: 'Front office', r: 0, why: 'Graduates, motto and all. That\'s the real one.' },
  { s: 'sb', k: 'sign', img: 'sb_paw', bg: '#fff', line: 'Bearcat Parking', from: 'Booster club', r: 0, why: 'The paw belongs to activities, and this is the approved one.' },
  { s: 'sb', k: 'banner', img: 'sb_dist', fx: 'teal', bg: '#fff', line: 'Spring Fling', from: 'Party planner', r: 'color', why: 'The guide shows an aqua version marked "not acceptable."' },
  { s: 'sb', k: 'jersey', fill: '#fff', trim: '#111', num: '33', img: 'sbS', from: 'Team manager', r: 0, why: 'The Block S is approved for activities.' },
  // Norfolk
  { s: 'norf', k: 'order', img: 'norf_district', item: 'Office folders, 600', rows: [['Maroon', 'PMS 505'], ['Note', 'Press can\'t mix Aggie Maroon'], ['Type', 'Calibri']], from: 'Print shop', r: 0, why: 'PMS 505 is Columbus\' maroon, but Norfolk allows it as a backup.' },
  { s: 'norf', k: 'order', img: 'norf_district', item: 'Hallway signs, 24', rows: [['Maroon', '#500000'], ['Accent', 'Gold'], ['Type', 'Arial']], from: 'Sign shop', r: 'color', why: 'The accents are gray and black. There\'s no gold in Norfolk.' },
  { s: 'norf', k: 'order', img: 'norf_district', item: 'Gym wall repaint', rows: [['Maroon', 'DS0574'], ['Light gray', 'DS1571'], ['Logo', 'District logo']], from: 'Maintenance', r: 0, why: 'Those are the guide\'s own paint codes. Maintenance did the reading.' },
  { s: 'norf', k: 'order', item: 'Spirit T-shirts, 200', rows: [['Maroon', '#500000'], ['Artwork', 'Panther from printer\'s clip art'], ['Type', 'Arial']], from: 'Booster club', r: 'logo', why: 'No other panthers. Only the official one.' },
  { s: 'norf', k: 'order', img: 'norf_district', item: 'Staff handbook', rows: [['Body text', 'Comic Sans'], ['Maroon', '#500000'], ['Accent', 'Gray']], from: 'Staff member', r: 'font', why: 'Six recommended fonts, and Comic Sans isn\'t one of them.' },
  // Columbus
  { s: 'col', k: 'sign', img: 'col_head', bg: '#fff', line: 'Discoverer Country', from: 'Booster club', r: 0, why: 'Maroon C, black outline. Correct.' },
  { s: 'col', k: 'sign', img: 'col_bad_swap', bg: '#fff', line: 'Discoverer Country', from: 'Sign shop', r: 'color', why: 'The colors traded places. The C is maroon with a black outline.' },
  { s: 'col', k: 'banner', img: 'col_bad_fx', bg: '#fff', line: 'State Bound', from: 'Student section', r: 'fx', why: 'A shadow and a shiny bevel, with no approval from marketing.' },
  { s: 'col', k: 'banner', img: 'col_ship_rev', full: 1, bg: '#000', line: 'Set Sail', from: 'Student council', r: 0, why: 'The schooner reversed on black is in the book.' },
  { s: 'col', k: 'jersey', fill: '#fff', trim: '#6f2c3f', num: '5', img: 'col_ship', fx: 'skew', from: 'Uniform supplier', r: 'skew', why: 'The ship is leaning. No skewing, even in high winds.' },
  { s: 'col', k: 'order', img: 'col_head', item: 'Lapel pins, 150', rows: [['Logo', 'Primary C'], ['Width', '5/8 inch'], ['Maroon', 'PMS 505']], from: 'Alumni group', r: 'size', why: 'The primary C can\'t be less than an inch wide.' },
  { s: 'col', k: 'order', img: 'col_head', item: 'Dance posters, 80', rows: [['Headline', 'Bean Sprout DNA'], ['Body text', 'Lato'], ['Approval', 'None on file']], from: 'Student council', r: 'script', why: 'It\'s a real brand font, but only with marketing\'s approval.' },
  // Archangels Catholic
  { s: 'arch', k: 'letter', img: 'arch_gold', head: 'Annual appeal', body: 'Thank you for supporting Catholic education. Your gift helps all five parishes.', from: 'Advancement Office', r: 0, why: 'Two-tone gold is an approved version.' },
  { s: 'arch', k: 'letter', img: 'arch_bad_fade', head: 'Back-to-school night', body: 'Join us in the gym for a short program and a tour of the building.', from: 'Volunteer', r: 'fade', why: 'It\'s faded. North Platte would allow this. Archangels doesn\'t.' },
  { s: 'arch', k: 'sign', img: 'arch_bad_tilt', bg: '#fff', line: 'Fish Fry Friday', from: 'Parish volunteer', r: 'tilt', why: 'A jaunty angle is still a rotation.' },
  { s: 'arch', k: 'sign', img: 'arch_bad_crop', bg: '#fff', line: 'Go Defenders', from: 'Sign shop', r: 'crop', why: 'A third of the logo is missing.' },
  { s: 'arch', k: 'jersey', fill: '#fff', trim: '#1a3b7b', num: '', img: 'arch_head', note: 'Crest only. No school name. No approval.', from: 'T-shirt vendor', r: 'crest', why: 'The crest alone needs approval from the Advancement Office.' },
  { s: 'arch', k: 'order', img: 'arch_black', item: 'Youth camp flyer', rows: [['Logo', 'All black'], ['Type', 'Glacial Indifference'], ['Extra art', 'Cartoon angel']], from: 'Camp volunteer', r: 'clip', why: 'The logo and font are right. The cartoon angel has to go.' },
  // Bergan Catholic
  { s: 'berg', k: 'jersey', fill: '#ffd100', trim: '#238552', num: '11', img: 'berg_b', from: 'Uniform supplier', r: 'jersey', why: 'Gold is an accent. Main jerseys are green, black or white.' },
  { s: 'berg', k: 'jersey', fill: '#000', trim: '#238552', num: '11', numc: '#ffd100', img: 'berg_gold', from: 'Uniform supplier', r: 0, why: 'A black jersey with gold lettering is allowed.' },
  { s: 'berg', k: 'jersey', fill: '#a5acaf', trim: '#238552', num: '40', img: 'berg_head', from: 'Team manager', r: 'jersey', why: 'Gray is an accent too. It can\'t be the main color.' },
  { s: 'berg', k: 'order', img: 'berg_sports', item: 'Team photo poster', rows: [['Photo', 'Team picture'], ['Logo', 'Centered over the back row'], ['Color', 'Kelly and black']], from: 'Parent photographer', r: 'face', why: 'That covers somebody\'s face. Logos go in open space.' },
  { s: 'berg', k: 'order', img: 'berg_school', item: 'Parent newsletter', rows: [['School name', 'Evogria'], ['Body text', 'Evogria'], ['Color', 'Kelly and white']], from: 'Front office', r: 'evo', why: 'Evogria is strictly for the school name. Four pages of it is a crime.' },
  { s: 'berg', k: 'order', img: 'berg_school', item: 'Parent newsletter', rows: [['School name', 'Evogria'], ['Body text', 'Arial Nova'], ['Color', 'Kelly, hunter and gold']], from: 'Front office', r: 0, why: 'Right fonts, and that color trio is on the approved list.' },
  // Bryan
  { s: 'bryan', k: 'sign', img: 'bry_ok', bg: '#fff', line: 'Los Osos', from: 'Booster club', r: 0, why: 'Bear on top, standing straight.' },
  { s: 'bryan', k: 'banner', img: 'bry_bad_re', bg: '#fff', line: 'Go Big Green', from: 'Banner shop', r: 'place', why: 'The bear is on the right. Above or to the left, please.' },
  { s: 'bryan', k: 'jersey', fill: '#295135', trim: '#c5b683', num: '', img: 'bry_gold', from: 'Spirit shop', r: 0, why: 'A solid gold B Claw is an approved download.' },
  { s: 'bryan', k: 'banner', img: 'bry_bad_tilt', bg: '#fff', line: 'Homecoming', from: 'Student council', r: 'tilt', why: 'Tipped, with a shadow. The bear stands straight.' },
  { s: 'bryan', k: 'order', img: 'bry_ok', item: 'Pencils, 1,000', rows: [['Logo', 'Vertical, full'], ['Length', '1 inch'], ['Green', 'PMS 350']], from: 'School store', r: 'size', why: 'The full logo needs at least 1½ inches.' },
  // Burke
  { s: 'burke', k: 'sign', img: 'burke_ok', bg: '#fff', line: 'You Can Fly', from: 'Booster club', r: 0, why: 'The stacked version, exactly as issued.' },
  { s: 'burke', k: 'sign', img: 'burke_bad_old', bg: '#fff', line: 'Bulldog Alumni', from: 'Alumni group', r: 'old', why: 'Nostalgic, but Burke bans older versions of the logo.' },
  { s: 'burke', k: 'banner', img: 'burke_bad_mascot', bg: '#fff', line: 'Dog Days', from: 'Summer program', r: 'dog', why: 'Good boy. Wrong boy.' },
  { s: 'burke', k: 'sign', img: 'burke_bad_font', bg: '#fff', line: 'Planetarium open', from: 'Astronomy club', r: 'font', why: 'The right bulldog, but someone went script on the lettering.' },
  // Buena Vista
  { s: 'bv', k: 'sign', img: 'bv_ok', bg: '#fff', line: 'Run With the Herd', from: 'Booster club', r: 0, why: 'Level bison, right colors.' },
  { s: 'bv', k: 'sign', img: 'bv_bad_tilt', bg: '#fff', line: 'Track Meet Today', from: 'Track team', r: 'level', why: 'The bison is running uphill. Keep it level, with no shadow.' },
  { s: 'bv', k: 'banner', img: 'bv_bad_mascot', bg: '#fff', line: 'Bison Pride', from: 'Student council', r: 'art', why: 'That bison doesn\'t go here.' },
  { s: 'bv', k: 'order', img: 'bv_black', item: 'Event wristbands', rows: [['Logo', 'One-color black'], ['Height', '1/2 inch'], ['Background', 'White']], from: 'Event staff', r: 'size', why: 'Black is fine, but the logo has to be at least an inch tall.' },
  // Fairbury
  { s: 'gi', k: 'sign', img: 'gi_isl', bg: '#fff', line: 'Wear purple, be gold', from: 'Booster club', r: 0, why: 'The official two-palm logo, and even the slogan is an approved hashtag.' },
  { s: 'gi', k: 'jersey', img: 'gi_gold', fill: '#5C2D91', trim: '#B8B078', num: '22', from: 'Team manager', r: 0, why: 'It looks recolored, but the all-gold GI is a version the district provides.' },
  { s: 'gi', k: 'order', img: 'gi_main', item: 'Activity club shirts, 60', rows: [['Club name', 'Revue Italic'], ['Back text', 'Myriad Pro Bold'], ['Purple', 'PMS 267']], from: 'Spirit shop', r: 0, why: 'Revue Italic is the official font for activities and clubs.' },
  { s: 'gi', k: 'banner', img: 'gi_badpalm', bg: '#fff', line: 'Islander Luau', from: 'Student council', r: 'palm', why: 'That\'s clip art. Grand Island has one official palm tree design, and this isn\'t it.' },
  { s: 'gi', k: 'jersey', img: 'gi_badpalm', fill: '#fff', trim: '#5C2D91', from: 'Spirit shop', r: 'palm', why: 'Wrong palm tree. The guide bans other palms on apparel by name.' },
  { s: 'gi', k: 'banner', img: 'gi_main', fx: 'flip', bg: '#fff', line: 'Islander Pride', from: 'Banner shop', r: 'angle', why: 'The GI is mirrored. The guide bans flipping it.' },
  { s: 'gi', k: 'sign', img: 'gi_main', fx: 'teal', bg: '#fff', line: 'Go GI', from: 'Sign shop', r: 'color', why: 'The GI went green. Only use the colored versions the district provides.' },
  { s: 'gi', k: 'order', img: 'gi_main', item: 'Staff pens, 400', rows: [['Logo', 'GI'], ['Width', '1 inch'], ['Purple', 'PMS 267']], from: 'Activities office', r: 'size', why: 'An inch is too small. The minimum is 1.5 inches wide.' },
  { s: 'gi', k: 'order', img: 'gi_palm', item: 'Embroidered polos, 30', rows: [['Logo', 'Palm Tree Radial'], ['Width', '3 inches'], ['Proof', 'Skip it, we\'re in a hurry']], from: 'Coaches', r: 'proof', why: 'The palms may be too complex to stitch, so the guide says to always ask for a proof.' },
  { s: 'fair', k: 'sign', img: 'fair_full', bg: '#fff', line: 'Downtown parade route', from: 'Booster club', r: 0, why: 'Top hat, mustache, striped pants. All Jeff.' },
  { s: 'fair', k: 'banner', img: 'fair_full', bg: '#111921', line: 'Friday Night', from: 'Banner shop', r: 'dark', why: '"Public Schools" vanished. Dark on dark needs the white outline.' },
  { s: 'fair', k: 'banner', img: 'fairbury', fx: 'glow', bg: '#fff', line: 'Jeff Nation', from: 'Student section', r: 'fx', why: 'Jeff doesn\'t glow. No shadows or glows.' },
  { s: 'fair', k: 'sign', img: 'fairbury', fx: 'squish', bg: '#fff', line: 'Go Jeffs', from: 'Sign shop', r: 'squish', why: 'Jeff has been stretched wide. He\'s a slim man.' },
  { s: 'fair', k: 'order', img: 'fairbury', item: 'Mascot costume repair', rows: [['Coat', 'PMS 7627 crimson'], ['Pants', 'PMS 7405 gold stripe'], ['Face', 'PMS 7499 "Jeff Skin Tone"']], from: 'Costume shop', r: 0, why: 'All three are official, and yes, "Jeff Skin Tone" is a named color in the guide.' }
];

// PAINT: colors to mix from memory [school, color name, hex, note, logo shown at the reveal]
var PAINTS = [
  ['Columbus', 'maroon', '#6F2C3F', 'Pantone 505.', 'col_head'],
  ['Norfolk', 'Aggie Maroon', '#500000', 'Created for Texas A&M, borrowed by Norfolk.', 'norf_head'],
  ['Kearney', 'Bearcat Blue', '#0058A4', 'Pantone 293.', 'kea_k'],
  ['Kearney', 'Bearcat Gold', '#FBD206', 'Pantone 109.', 'kea_k'],
  ['Plattsmouth', 'Platte Blue', '#0559A9', 'Nearly a dead ringer for Kearney\'s Bearcat Blue.', 'plats'],
  ['North Platte', 'blue', '#1B58C6', 'The guide says it stands for trust, loyalty and imagination.', 'np_dog'],
  ['North Platte', 'gold', '#FDCE06', 'It stands for hope, power and celebration.', 'np_dog'],
  ['Pius X', 'green', '#046A38', 'Thunderbolt green.', 'pius'],
  ['Bergan Catholic', 'kelly green', '#238552', 'One of three greens in the guide.', 'berg_head'],
  ['Hemingford', 'Hemingford Red', '#BF1100', 'Pantone 485.', 'hem_head'],
  ['Adams Central', 'Patriots Red', '#C8102E', 'Crete and Westside use this same hex code.', 'ac_head'],
  ['Fairbury', 'crimson', '#A72D2A', 'Pantone 7627, for Jeff\'s coat.', 'fairbury'],
  ['Fairbury', '"Jeff Skin Tone"', '#FDEEB6', 'A real, official, named color. Pantone 7499.', 'fairbury'],
  ['Omaha Central', 'Eagle Purple', '#5C2F92', 'Pantone 2597.', 'cen_flag'],
  ['Omaha Bryan', 'Forest Green', '#295135', 'Pantone 350.', 'bry_head'],
  ['Omaha Benson', 'kelly green', '#00704A', 'Pantone 356.', 'ben_head'],
  ['Omaha North', 'Viking Blue', '#0762AF', 'Pantone 286.', 'nor_head'],
  ['Grand Island', 'purple', '#5C2D91', 'Pantone 267. Nearly a twin of Omaha Central\'s Eagle Purple.', 'gi_main'],
  ['Omaha Westview', 'orange', '#ED7422', 'For the Wolverines.', 'wv_head'],
  ['Archangels Catholic', 'royal blue', '#1A3B7B', 'For the wisdom of God, the guide says.', 'arch_head']
];

// LINEUP: [image, school, usable fakes]
var LINEUP = [
  ['crete_head', 'Crete', ['flip', 'hue', 'thin']], ['hem_head', 'Hemingford', ['flip', 'hue', 'thin']],
  ['np_dog', 'North Platte', ['flip', 'hue', 'thin']], ['fairbury', 'Fairbury', ['flip', 'hue', 'wide']],
  ['burke_head', 'Omaha Burke', ['flip', 'hue', 'wide']], ['wv_head', 'Omaha Westview', ['flip', 'hue', 'thin']],
  ['plats', 'Plattsmouth', ['lean', 'hue', 'thin']], ['sou_head', 'Omaha South', ['lean', 'hue', 'thin']],
  ['nor_head', 'Omaha North', ['lean', 'hue', 'wide']], ['nw_head', 'Omaha Northwest', ['lean', 'hue', 'thin']],
  ['bv_head', 'Omaha Buena Vista', ['lean', 'hue', 'wide']], ['mnorth', 'Millard North', ['flip', 'hue', 'thin']],
  ['gi_main', 'Grand Island', ['flip', 'thin', 'lean']],
  ['wayne', 'Wayne', ['flip', 'hue', 'wide']], ['sb_paw', 'Scottsbluff', ['lean', 'hue', 'thin']],
  ['ben_head', 'Omaha Benson', ['flip', 'hue', 'thin']], ['bridgeport', 'Bridgeport', ['flip', 'hue', 'wide']]
];
