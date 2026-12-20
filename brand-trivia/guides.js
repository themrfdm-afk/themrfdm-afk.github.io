// Guide sources. read: 1 = we read the guide itself.
var OPS = 'https://opsbrand.org/';
var GUIDES = [
  ['Adams Central', 'https://adamscentral.us/brand', 'One font, no orange Patriots.'],
  ['Archangels Catholic', 'https://drive.google.com/file/d/1ZPsWvqkoLofxTvoJy41jpCJaZqpzlhje/view', 'Five wing layers for five parishes.'],
  ['Bergan Catholic', 'https://www.berganknights.org/file_download/inline/7a49b648-7354-438f-9c96-c032972a57ef', 'Never put a logo on a face.'],
  ['Columbus', 'https://files.smartsites.parentsquare.com/12740/current_-_cps_-_brand_identity_-_updated_2024_branding_information.pdf', 'Home of the font Bean Sprout DNA.'],
  ['Crete', 'https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/4360/Cps/78eded3d-0f78-4271-81d5-4ea8691e7ac3/CPS_BrandGuide_MASTER.pdf?disposition=inline', 'The longest one, at 55 pages.'],
  ['Fairbury', 'https://unanimous.lingoapp.com/k/Fairbury-Public-Schools-Brand-Guide-Public-dGpzyD', '"Jeff Skin Tone" is an official color.'],
  ['Grand Island', 'https://resources.finalsite.net/images/v1754322597/gipsorg/q0bbmbk6rhwmhbzt6coi/GIPSBrandStandards24x36_250617.pdf', 'One official palm tree. No other palms.'],
  ['Hemingford', 'https://hemingfordschools.socs.net/vimages/shared/vnews/stories/666231ddf0e5b/Brand%20Guide%2023.pdf', 'Everything faces left.'],
  ['Kearney', 'https://resources.finalsite.net/images/v1792672621/kearneypublicschoolsorg/fu9zywnhlmrkntwimfrp/KPSBRANDGUIDELINES.pdf', 'Bearcat Blue, Bearcat Gold and Folio.'],
  ['Norfolk', 'https://www.norfolkpublicschools.org/assets/site/district/documents/Communications/norfolk-public-schools-marketing-and-branding-guidelines-updated-duplicate.pdf', 'The maroon is Texas A&M\'s.'],
  ['North Platte', 'https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/1968/Npps/e1c21c28-5e38-4350-a6fa-00016cd96e11/Branding-Guide-2026.pdf?disposition=inline', 'Do not "squish."'],
  ['Omaha Benson', OPS + 'benson', 'No different bunnies.'],
  ['Omaha Bryan', OPS + 'bryan', 'The bear stands up straight.'],
  ['Omaha Buena Vista', OPS + 'buena-vista', 'Students named Mike Bison.'],
  ['Omaha Burke', OPS + 'burke', 'No outdated bulldogs.'],
  ['Omaha Central', OPS + 'central', 'Eagle Purple is Pantone 2597.'],
  ['Omaha North', OPS + 'north', 'Viking Blue and Viking Yellow.'],
  ['Omaha Northwest', OPS + 'northwest-high-brand', 'Keep the husky head straight.'],
  ['Omaha South', OPS + 'south', 'The bull can replace the O.'],
  ['Omaha Westview', OPS + 'westview', 'One page calls the wolverine a bear.'],
  ['Omaha Westside', 'https://resources.finalsite.net/images/v1749463451/westside66org/hy729sc9mvcbcywlcta1/WCS_Brand_Standards_2024-25.pdf', 'Westside Community Schools, then WCS.'],
  ['Lincoln Pius X', 'https://www.piusx.net/communications/brand/', 'It\'s "the Tenth."'],
  ['Plattsmouth', 'https://www.pcsd.org/district/our-brand.html', 'The P holds a pitchfork.'],
  ['Scottsbluff', 'https://company-65254.frontify.com/d/utIYdRmpFrDQ/scottsbluff-public-schools-style-guide', 'The old oval is "not acceptable."']
];
var LPS = 'https://www.lps.org/o/communications/page/branding-guidelines', PLV = 'https://www.plcschools.org/our-district/brand';
GUIDES = GUIDES.concat(['Lincoln East', 'Lincoln High', 'Lincoln North Star', 'Lincoln Northeast', 'Lincoln Northwest', 'Lincoln Southeast', 'Lincoln Southwest', 'Lincoln Standing Bear'].map(function (s) { return [s, LPS, 'District guide. It covers the LPS logo, not school mascots.']; }));
var LOCKED = [
].concat(['Papillion-La Vista', 'Papillion-La Vista South'].map(function (s) { return [s, PLV, 'Covered by the district guide. We saw only excerpts.']; }),
  [['Gretna', '', 'A design firm made a brand book. We never found it posted.'], ['Gretna East', 'https://dlrgroup.com/work/gretna-east-high-school-rebrand', 'A design firm made a brand book. We found only its case study.'], ['Hastings St. Cecilia', '', 'The site mentions a style guide but doesn\'t link to it.']]);
var PARTIAL = [
  ['Anselmo-Merna', 'https://www.a-mps.org/page/logos', 'Logo page'], ['Centennial', 'https://www.centennialbroncos.org/page/district-logos-images', 'Logo page'],
  ['Elm Creek', 'https://www.elmcreekschools.org/documents/secondary/athletics/logos/495155', 'Logo files'], ['Elwood', 'https://www.elwoodpirates.org/o/hi-line-bulls/page/logo-download', 'Logo downloads, shared with the Hi-Line co-op'],
  ['Johnson County Central', 'https://www.jccentral.org/vnews/display.v/SEC/District%7CJCC%20Logos', 'Logos and colors'], ['Lexington', 'https://www.lexschools.org', 'Logo and color page on the district site'],
  ['Norris', 'https://www.norris160.org/resources/general/nsd-images', 'Logos and colors'], ['Platteview', 'https://drive.google.com/drive/folders/11t5UL7xXATG5EHBoch4-MZdo8DRuhPaC', 'Media and brand folder'],
  ['Palmyra', 'https://www.districtor1.org/page/branding-guidelines-and-logos', 'Logos, colors and typefaces on a guidelines page'],
  ['West Holt', 'https://www.westholtps.org/documents/more/teacher-forms/husky-logos/416336', 'Logo files'], ['Wynot', 'https://www.wynotpublicschools.org/page/official-logos', 'Official logos page']
];
