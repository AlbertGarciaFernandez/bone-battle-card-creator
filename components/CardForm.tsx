import React, { useState } from 'react';
import { CardData, HoodColor, GEAR_CATEGORIES, KINKS_CATEGORIES, CardPosition, SHOE_SIZE_ROWS } from '../types';
import EditorDialog from './EditorDialog';
import { Image as ImageIcon, Bone, AlertCircle, Upload, Info, Dog, X, Globe, Instagram } from 'lucide-react';
import { UPLOAD_IMAGE_LIMIT_BYTES } from '../lib/optimizeUploadedImage.js';

import type { StepId } from './creator/CreatorProgress';

interface CardFormProps {
  step: StepId;
  onChooseRequest: () => void;
  card: CardData;
  setCard: (card: CardData) => void;
  onImageFileChange?: (file: File | null) => void;
  onGenerateImage: () => void;
  isGeneratingImage: boolean;
}

const POSITION_OPTIONS: { label: string; value: CardPosition }[] = [
  { label: 'Left Top', value: 'left-top' },
  { label: 'Left Middle', value: 'left-middle' },
  { label: 'Left Bottom', value: 'left-bottom' },
  { label: 'Right Top', value: 'right-top' },
  { label: 'Right Middle', value: 'right-middle' },
  { label: 'Right Bottom', value: 'right-bottom' },
];

const COUNTRIES = [
  { code: "AF", name: "Afghanistan" },
  { code: "AX", name: "Aland Islands" },
  { code: "AL", name: "Albania" },
  { code: "DZ", name: "Algeria" },
  { code: "AS", name: "American Samoa" },
  { code: "AD", name: "Andorra" },
  { code: "AO", name: "Angola" },
  { code: "AI", name: "Anguilla" },
  { code: "AQ", name: "Antarctica" },
  { code: "AG", name: "Antigua and Barbuda" },
  { code: "AR", name: "Argentina" },
  { code: "AM", name: "Armenia" },
  { code: "AW", name: "Aruba" },
  { code: "AU", name: "Australia" },
  { code: "AT", name: "Austria" },
  { code: "AZ", name: "Azerbaijan" },
  { code: "BS", name: "Bahamas" },
  { code: "BH", name: "Bahrain" },
  { code: "BD", name: "Bangladesh" },
  { code: "BB", name: "Barbados" },
  { code: "BY", name: "Belarus" },
  { code: "BE", name: "Belgium" },
  { code: "BZ", name: "Belize" },
  { code: "BJ", name: "Benin" },
  { code: "BM", name: "Bermuda" },
  { code: "BT", name: "Bhutan" },
  { code: "BO", name: "Bolivia" },
  { code: "BQ", name: "Bonaire, Sint Eustatius and Saba" },
  { code: "BA", name: "Bosnia and Herzegovina" },
  { code: "BW", name: "Botswana" },
  { code: "BV", name: "Bouvet Island" },
  { code: "BR", name: "Brazil" },
  { code: "IO", name: "British Indian Ocean Territory" },
  { code: "BN", name: "Brunei Darussalam" },
  { code: "BG", name: "Bulgaria" },
  { code: "BF", name: "Burkina Faso" },
  { code: "BI", name: "Burundi" },
  { code: "KH", name: "Cambodia" },
  { code: "CM", name: "Cameroon" },
  { code: "CA", name: "Canada" },
  { code: "CV", name: "Cape Verde" },
  { code: "KY", name: "Cayman Islands" },
  { code: "CF", name: "Central African Republic" },
  { code: "TD", name: "Chad" },
  { code: "CL", name: "Chile" },
  { code: "CN", name: "China" },
  { code: "CX", name: "Christmas Island" },
  { code: "CC", name: "Cocos (Keeling) Islands" },
  { code: "CO", name: "Colombia" },
  { code: "KM", name: "Comoros" },
  { code: "CG", name: "Congo" },
  { code: "CD", name: "Congo, Democratic Republic of the" },
  { code: "CK", name: "Cook Islands" },
  { code: "CR", name: "Costa Rica" },
  { code: "CI", name: "Cote d'Ivoire" },
  { code: "HR", name: "Croatia" },
  { code: "CU", name: "Cuba" },
  { code: "CW", name: "Curacao" },
  { code: "CY", name: "Cyprus" },
  { code: "CZ", name: "Czech Republic" },
  { code: "DK", name: "Denmark" },
  { code: "DJ", name: "Djibouti" },
  { code: "DM", name: "Dominica" },
  { code: "DO", name: "Dominican Republic" },
  { code: "EC", name: "Ecuador" },
  { code: "EG", name: "Egypt" },
  { code: "SV", name: "El Salvador" },
  { code: "GQ", name: "Equatorial Guinea" },
  { code: "ER", name: "Eritrea" },
  { code: "EE", name: "Estonia" },
  { code: "ET", name: "Ethiopia" },
  { code: "FK", name: "Falkland Islands (Malvinas)" },
  { code: "FO", name: "Faroe Islands" },
  { code: "FJ", name: "Fiji" },
  { code: "FI", name: "Finland" },
  { code: "FR", name: "France" },
  { code: "GF", name: "French Guiana" },
  { code: "PF", name: "French Polynesia" },
  { code: "TF", name: "French Southern Territories" },
  { code: "GA", name: "Gabon" },
  { code: "GM", name: "Gambia" },
  { code: "GE", name: "Georgia" },
  { code: "DE", name: "Germany" },
  { code: "GH", name: "Ghana" },
  { code: "GI", name: "Gibraltar" },
  { code: "GR", name: "Greece" },
  { code: "GL", name: "Greenland" },
  { code: "GD", name: "Grenada" },
  { code: "GP", name: "Guadeloupe" },
  { code: "GU", name: "Guam" },
  { code: "GT", name: "Guatemala" },
  { code: "GG", name: "Guernsey" },
  { code: "GN", name: "Guinea" },
  { code: "GW", name: "Guinea-Bissau" },
  { code: "GY", name: "Guyana" },
  { code: "HT", name: "Haiti" },
  { code: "HM", name: "Heard Island and McDonald Islands" },
  { code: "VA", name: "Holy See (Vatican City State)" },
  { code: "HN", name: "Honduras" },
  { code: "HK", name: "Hong Kong" },
  { code: "HU", name: "Hungary" },
  { code: "IS", name: "Iceland" },
  { code: "IN", name: "India" },
  { code: "ID", name: "Indonesia" },
  { code: "IR", name: "Iran, Islamic Republic of" },
  { code: "IQ", name: "Iraq" },
  { code: "IE", name: "Ireland" },
  { code: "IM", name: "Isle of Man" },
  { code: "IL", name: "Israel" },
  { code: "IT", name: "Italy" },
  { code: "JM", name: "Jamaica" },
  { code: "JP", name: "Japan" },
  { code: "JE", name: "Jersey" },
  { code: "JO", name: "Jordan" },
  { code: "KZ", name: "Kazakhstan" },
  { code: "KE", name: "Kenya" },
  { code: "KI", name: "Kiribati" },
  { code: "KP", name: "Korea, Democratic People's Republic of" },
  { code: "KR", name: "Korea, Republic of" },
  { code: "KW", name: "Kuwait" },
  { code: "KG", name: "Kyrgyzstan" },
  { code: "LA", name: "Lao People's Democratic Republic" },
  { code: "LV", name: "Latvia" },
  { code: "LB", name: "Lebanon" },
  { code: "LS", name: "Lesotho" },
  { code: "LR", name: "Liberia" },
  { code: "LY", name: "Libya" },
  { code: "LI", name: "Liechtenstein" },
  { code: "LT", name: "Lithuania" },
  { code: "LU", name: "Luxembourg" },
  { code: "MO", name: "Macao" },
  { code: "MK", name: "Macedonia, the Former Yugoslav Republic of" },
  { code: "MG", name: "Madagascar" },
  { code: "MW", name: "Malawi" },
  { code: "MY", name: "Malaysia" },
  { code: "MV", name: "Maldives" },
  { code: "ML", name: "Mali" },
  { code: "MT", name: "Malta" },
  { code: "MH", name: "Marshall Islands" },
  { code: "MQ", name: "Martinique" },
  { code: "MR", name: "Mauritania" },
  { code: "MU", name: "Mauritius" },
  { code: "YT", name: "Mayotte" },
  { code: "MX", name: "Mexico" },
  { code: "FM", name: "Micronesia, Federated States of" },
  { code: "MD", name: "Moldova, Republic of" },
  { code: "MC", name: "Monaco" },
  { code: "MN", name: "Mongolia" },
  { code: "ME", name: "Montenegro" },
  { code: "MS", name: "Montserrat" },
  { code: "MA", name: "Morocco" },
  { code: "MZ", name: "Mozambique" },
  { code: "MM", name: "Myanmar" },
  { code: "NA", name: "Namibia" },
  { code: "NR", name: "Nauru" },
  { code: "NP", name: "Nepal" },
  { code: "NL", name: "Netherlands" },
  { code: "NC", name: "New Caledonia" },
  { code: "NZ", name: "New Zealand" },
  { code: "NI", name: "Nicaragua" },
  { code: "NE", name: "Niger" },
  { code: "NG", name: "Nigeria" },
  { code: "NU", name: "Niue" },
  { code: "NF", name: "Norfolk Island" },
  { code: "MP", name: "Northern Mariana Islands" },
  { code: "NO", name: "Norway" },
  { code: "OM", name: "Oman" },
  { code: "PK", name: "Pakistan" },
  { code: "PW", name: "Palau" },
  { code: "PS", name: "Palestine, State of" },
  { code: "PA", name: "Panama" },
  { code: "PG", name: "Papua New Guinea" },
  { code: "PY", name: "Paraguay" },
  { code: "PE", name: "Peru" },
  { code: "PH", name: "Philippines" },
  { code: "PN", name: "Pitcairn" },
  { code: "PL", name: "Poland" },
  { code: "PT", name: "Portugal" },
  { code: "PR", name: "Puerto Rico" },
  { code: "QA", name: "Qatar" },
  { code: "RE", name: "Reunion" },
  { code: "RO", name: "Romania" },
  { code: "RU", name: "Russia" },
  { code: "RW", name: "Rwanda" },
  { code: "BL", name: "Saint Barthelemy" },
  { code: "SH", name: "Saint Helena" },
  { code: "KN", name: "Saint Kitts and Nevis" },
  { code: "LC", name: "Saint Lucia" },
  { code: "MF", name: "Saint Martin (French part)" },
  { code: "PM", name: "Saint Pierre and Miquelon" },
  { code: "VC", name: "Saint Vincent and the Grenadines" },
  { code: "WS", name: "Samoa" },
  { code: "SM", name: "San Marino" },
  { code: "ST", name: "Sao Tome and Principe" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "SN", name: "Senegal" },
  { code: "RS", name: "Serbia" },
  { code: "SC", name: "Seychelles" },
  { code: "SL", name: "Sierra Leone" },
  { code: "SG", name: "Singapore" },
  { code: "SX", name: "Sint Maarten (Dutch part)" },
  { code: "SK", name: "Slovakia" },
  { code: "SI", name: "Slovenia" },
  { code: "SB", name: "Solomon Islands" },
  { code: "SO", name: "Somalia" },
  { code: "ZA", name: "South Africa" },
  { code: "GS", name: "South Georgia and the South Sandwich Islands" },
  { code: "SS", name: "South Sudan" },
  { code: "ES", name: "Spain" },
  { code: "LK", name: "Sri Lanka" },
  { code: "SD", name: "Sudan" },
  { code: "SR", name: "Suriname" },
  { code: "SJ", name: "Svalbard and Jan Mayen" },
  { code: "SZ", name: "Swaziland" },
  { code: "SE", name: "Sweden" },
  { code: "CH", name: "Switzerland" },
  { code: "SY", name: "Syrian Arab Republic" },
  { code: "TW", name: "Taiwan" },
  { code: "TJ", name: "Tajikistan" },
  { code: "TZ", name: "Tanzania, United Republic of" },
  { code: "TH", name: "Thailand" },
  { code: "TL", name: "Timor-Leste" },
  { code: "TG", name: "Togo" },
  { code: "TK", name: "Tokelau" },
  { code: "TO", name: "Tonga" },
  { code: "TT", name: "Trinidad and Tobago" },
  { code: "TN", name: "Tunisia" },
  { code: "TR", name: "Turkey" },
  { code: "TM", name: "Turkmenistan" },
  { code: "TC", name: "Turks and Caicos Islands" },
  { code: "TV", name: "Tuvalu" },
  { code: "UG", name: "Uganda" },
  { code: "UA", name: "Ukraine" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "GB", name: "United Kingdom" },
  { code: "US", name: "United States" },
  { code: "UM", name: "United States Minor Outlying Islands" },
  { code: "UY", name: "Uruguay" },
  { code: "UZ", name: "Uzbekistan" },
  { code: "VU", name: "Vanuatu" },
  { code: "VE", name: "Venezuela" },
  { code: "VN", name: "Vietnam" },
  { code: "VG", name: "Virgin Islands, British" },
  { code: "VI", name: "Virgin Islands, U.S." },
  { code: "WF", name: "Wallis and Futuna" },
  { code: "EH", name: "Western Sahara" },
  { code: "YE", name: "Yemen" },
  { code: "ZM", name: "Zambia" },
  { code: "ZW", name: "Zimbabwe" },
].sort((a, b) => a.name.localeCompare(b.name));

const GEAR_DESCRIPTIONS: Record<string, string> = {
  "Rubber": "Latex, gummi, masks, suits, that shiny second skin feeling...",
  "Leather": "Classic gear, harnesses, boots, caps, vests, the smell of real leather...",
  "Sox/Sneaker": "Sports socks, sneakers, trainers, white cotton, dirty soles or fresh out of the box...",
  "Jocks/Undies": "Athletic supporters, briefs, boxer briefs, showing off the waistband and athletic form...",
  "Furry": "Fursuits, tails, ears, paw mitts, animal transformation and persona play...",
  "MX/Biker": "Motocross gear, helmets, gloves, heavy padding, boots and high-octane aesthetics...",
  "Sportswear": "Tracksuits, football gear, gym wear, shiny nylon, spandex or mesh...",
  "Tactical/Unif.": "Police, military, security, camo, heavy boots, authority and power play uniforms..."
};

const KINK_DESCRIPTIONS: Record<string, string> = {
  "Outdoor/Dares": "Cruising, risky exhibitionism at public spaces or outdoors, daring tasks or actions where you could be caught...",
  "Sniffing": "Sox, sneakers, underwear, feet, pits, crotch - exploring scents and pheromones...",
  "Edging": "Riding the edge of climax, cum denial, prolonged stimulation and deep focus (gooning)...",
  "Fisting": "Hand or arm penetration, anal stretching, rosebuds and extreme depth play...",
  "ABDL": "Adult baby, diapers, sucking pacifiers, baby bottles, jumpers and regression play...",
  "Toys": "Dildos, plugs, balls, fucking machines and various hardware for stimulation...",
  "Cuckolding": "Sexual arousal from the experience of a partner having sex with someone else (voyeurism, humiliation, submission, or compersion)...",
  "Power Play": "Mental domination, worship, exchanging power, mind control, hypnotism, triggers and psychological manipulation...",
  "Chastity": "Cock cages, clit covers, shrinking, denial and long-term locked states...",
  "BDSM": "Bondage, discipline, dominance, submission, sadism, masochism - physical play involving impact, restraint and pain...",
  "Verbal": "Moaning, calling names, voice messages, whispering, commands and dirty talk...",
  "Dirty": "Spit, piss, mud, puke, scat - exploring bodily fluids and 'messy' play states..."
};

const CardForm: React.FC<CardFormProps> = ({
  step,
  onChooseRequest,
  card,
  setCard,
  onImageFileChange,
}) => {
  // Local state for conversions
  const [cm, setCm] = useState<string>('');
  const [ft, setFt] = useState<string>('');
  const [inch, setInch] = useState<string>('');
  const [heightUnit, setHeightUnit] = useState<'metric' | 'imperial'>('metric');

  const [activeInfo, setActiveInfo] = useState<string | null>(null);
  const socialPlatform = card.socialPlatform || 'instagram';
  const contactPlatform = card.contactPlatform || 'instagram';
  const setSocialPlatform = (value: 'instagram' | 'other') => handleChange('socialPlatform', value);
  const setContactPlatform = (value: 'instagram' | 'telegram') => setCard({
    ...card, contactPlatform: value, [value === 'instagram' ? 'telegramHandle' : 'instagramHandle']: '',
  });
  const [isCustomCountry, setIsCustomCountry] = useState(false);
  const [showCropModal, setShowCropModal] = useState(false);
  const [imageUploadError, setImageUploadError] = useState<string | null>(null);
  const handleChange = <K extends keyof CardData,>(field: K, value: CardData[K]) => {
    setCard({ ...card, [field]: value });
  };
  const handleMatrixChange = (category: 'gear' | 'kinks', key: string, value: number) => {
    const newMap = { ...card[category], [key]: value };
    setCard({ ...card, [category]: newMap });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setImageUploadError('Please upload an image file.');
        e.target.value = '';
        return;
      }
      if (file.size > UPLOAD_IMAGE_LIMIT_BYTES) {
        setImageUploadError('Image is too large. Please upload a photo under 20MB.');
        e.target.value = '';
        return;
      }

      // Use URL.createObjectURL instead of FileReader to save memory on mobile
      // (avoid huge base64 strings)
      const objectUrl = URL.createObjectURL(file);
      onImageFileChange?.(file);
      setImageUploadError(null);
      handleChange('imageUrl', objectUrl);

      // Clean up previous object URL if it exists and is a blob?
      // Since we store it in card.imageUrl, we can't easily track previous without extra state,
      // but browsers generally handle this okay for single page apps until reload.
      // Ideally we'd revoke old one, but for now this is a huge improvement over base64 string spam.
    }
  };

  const { gearTotal, kinksTotal, totalBones } = React.useMemo(() => {
    let gSum = 0;
    let kSum = 0;
    Object.values(card.gear).forEach((v) => gSum += (v as number));
    Object.values(card.kinks).forEach((v) => kSum += (v as number));
    return {
      gearTotal: gSum,
      kinksTotal: kSum,
      totalBones: gSum + kSum
    };
  }, [card.gear, card.kinks]);

  const isOverLimit = totalBones > 70;
  const isUnder50 = totalBones < 50;

  // Dog Tricks Calculation
  const missingBones = Math.max(0, 50 - totalBones);
  const requiredTricks = Math.ceil(missingBones / 4);

  // Height Conversion Logic — metrics in meters (e.g., 1.78m)
  const updateHeightFromM = (val: string) => {
    // Accept up to 4 chars: "X.XXm" format
    if (val.length > 4) return;
    setCm(val);
    const numM = parseFloat(val);
    if (!isNaN(numM) && numM > 0) {
      // Convert meters to inches: meters * 100 (to cm) / 2.54 (cm per inch)
      const totalInches = Math.round((numM * 100) / 2.54);
      const f = Math.floor(totalInches / 12);
      const i = Math.round(totalInches % 12);
      setFt(f.toString());
      setInch(i.toString());
      handleChange('height', `${val}m / ${f}'${i}"`);
    } else {
      setFt('');
      setInch('');
      handleChange('height', val);
    }
  };

  const updateHeightFromFtIn = (f: string, i: string) => {
    if (f.length > 2 || i.length > 2) return;
    setFt(f);
    setInch(i);
    const numF = parseFloat(f) || 0;
    const numI = parseFloat(i) || 0;
    if (numF > 0 || numI > 0) {
      const totalInches = (numF * 12) + numI;
      const totalCm = totalInches * 2.54;
      const formattedM = (totalCm / 100).toFixed(2);
      setCm(formattedM);
      handleChange('height', `${formattedM}m / ${numF}'${numI}"`);
    } else {
      setCm('');
      handleChange('height', '');
    }
  };

  // Strict Pawsday Validation (YYYY.MM)
  const handlePawsdayChange = (val: string) => {
    // Check if user is typing valid chars (digits or .)
    if (!/^[\d.]*$/.test(val)) return;

    // Limits
    if (val.length > 7) return;

    // Auto-dot insertion or strict typing?
    // User requested "prevention to enter something different than stated format YYYY.MM"
    // Let's enforce it strictly on blur or just mask it.

    handleChange('birthdate', val);
  };

  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const issues: Record<string, string | undefined> = {
    existingSerialNumber: !card.serialNumber.trim() ? 'Enter the serial number on your current card.' : undefined,
    pupName: card.name.trim().length < 2 ? 'Enter a pup name of at least two characters.' : undefined,
    imageUrl: !card.imageUrl ? 'Upload a photo or paste its URL.' : undefined,
    heightMeters: !cm || Number(cm) < 1 || Number(cm) > 2.5 ? 'Enter a height from 1.00 to 2.50 m.' : undefined,
    shoeSize: !card.shoeSize ? 'Choose your shoe size.' : undefined,
    pawsday: !/^\d{4}\.\d{2}$/.test(card.birthdate) ? 'Use YYYY.MM, for example 2021.05.' : undefined,
    country: !card.country.trim() ? 'Choose a country or enter a custom code.' : undefined,
    socialLink: !card.socialLink.trim() ? 'Enter your social handle or link.' : undefined,
  };
  const feedback = (id: string) => visited[id] && issues[id] ? (
    <p id={`${id}-error`} className="mt-1 text-sm text-red-300">{issues[id]}</p>
  ) : null;
  const fieldProps = (id: string, hint?: string) => ({
    'aria-invalid': Boolean(visited[id] && issues[id]),
    'aria-describedby': [hint, visited[id] && issues[id] && `${id}-error`].filter(Boolean).join(' ') || undefined,
    onBlur: () => setVisited(previous => previous[id] ? previous : { ...previous, [id]: true }),
  });
  const control = 'w-full min-w-0 min-h-11 rounded-md border border-neutral-500 bg-neutral-950 px-3 py-2 text-base text-white aria-[invalid=true]:border-red-400';
  return (
    <div className="bb-form min-w-0 space-y-6">

      <fieldset hidden={step !== 'request'} id="request" tabIndex={-1} className="scroll-mt-24 bb-panel min-w-0 p-4 sm:p-5">
        <legend className="bb-ribbon px-3 py-1.5 text-sm">What are you submitting?</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {([
            { value: 'new', label: 'New card', description: 'Submit a request for a new card.' },
            { value: 'update', label: 'Update existing card', description: 'Request changes to a card already created.' },
          ] as const).map((option) => (
            <label key={option.value} data-selected={card.submissionType === option.value} className="bb-tile flex items-start gap-3 p-3 cursor-pointer">
              <input
                type="radio"
                name="submissionType"
                value={option.value}
                checked={card.submissionType === option.value}
                onChange={() => { onChooseRequest(); setCard({ ...card, submissionType: option.value }); }}
                className="mt-1 accent-[#00fb01]"
              />
              <span>
                <span className="block text-sm font-bold">{option.label}</span>
                <span className="bb-muted block mt-1 text-xs">{option.description}</span>
              </span>
            </label>
          ))}
        </div>
        {card.submissionType === 'update' && (
          <div className="mt-3 space-y-3">
            <div>
              <label htmlFor="existingSerialNumber" className="block text-xs font-medium text-neutral-300 mb-1">Existing card serial number <span className="text-red-400">*</span></label>
              <input id="existingSerialNumber" {...fieldProps("existingSerialNumber")} type="text" value={card.serialNumber} maxLength={80} required
                onChange={(event) => handleChange('serialNumber', event.target.value)}
                placeholder="e.g. 0541" className={control} />
              {feedback("existingSerialNumber")}
            </div>
            <p className="rounded-lg border border-neutral-600 bg-neutral-800 px-3 py-2 text-xs leading-relaxed text-neutral-300" role="note">
              Updates are generally limited to once a year. See the BoneBattle FAQs for details and exceptions.
            </p>
          </div>
        )}
      </fieldset>

      <div hidden={step !== 'identity'} id="identity" tabIndex={-1} role="region" aria-labelledby="identity-title" className="scroll-mt-24 bb-panel min-w-0 p-4 sm:p-6 space-y-6">

        {/* Basic Info */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h3 id="identity-title" className="bb-ribbon px-3 py-1.5 text-lg">Pup Identity</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="pupName" className="block text-xs font-medium text-neutral-400 mb-1">
                Pup Name <span className="text-red-400">*</span>
              </label>
              <input
                id="pupName" {...fieldProps("pupName")}
                type="text"
                autoComplete="off"
                value={card.name}
                onChange={(e) => handleChange('name', e.target.value)}
                required
                minLength={2}
                maxLength={20}
                className={control}
                placeholder="Enter pup name (e.g. Rex)"
              />
              {feedback("pupName")}
              <p className="text-xs text-neutral-400 mt-1 italic">
                Just the name — e.g. 'Joker', not 'Pup Joker' or 'Pup Joker NL'. No prefix or suffix.
              </p>
            </div>
            <div>
              <label htmlFor="hoodColor" className="block text-xs font-medium text-neutral-400 mb-1">
                Hood Color <span className="text-red-400">*</span>
              </label>
              <select
                id="hoodColor"
                autoComplete="off"
                value={card.hoodColor}
                onChange={(e) => handleChange('hoodColor', e.target.value as HoodColor)}
                required
                className={control}
              >
                {Object.values(HoodColor).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <p className="text-xs text-neutral-400 mt-1 italic">
                The color you identify as. Choose "Multi" if you don't fit one group (like red vs blue).
              </p>
            </div>

            {/* Image Adjustments - Moved here by user request */}
            <div className="md:col-span-2 space-y-4">
              {/* Upload Image Section - Moved right below Crop & Position */}
              <div className="rounded-lg border border-dashed border-neutral-500 bg-neutral-950 p-4">
                <label htmlFor="imageUrl" className="block text-xs font-black text-neutral-400 mb-2 uppercase tracking-widest">
                  Choose your image <span className="text-red-400">*</span>
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <input
                      id="imageUrl" {...fieldProps("imageUrl")}
                      type="url"
                      autoComplete="off"
                      placeholder="Paste Image URL..."
                      value={card.imageUrl || ''}
                      onChange={(e) => {
                        onImageFileChange?.(null);
                        setImageUploadError(null);
                        handleChange('imageUrl', e.target.value);
                      }}
                      required
                      className={control}
                    />
                    {feedback("imageUrl")}
                  </div>
                  <div className="flex gap-2">
                    <label htmlFor="imageFileUpload" className="bb-secondary relative focus-within:outline focus-within:outline-2 focus-within:outline-[#00fb01] flex-1 sm:flex-none cursor-pointer flex items-center gap-2 group" title="Upload Image">
                      <Upload size={16} aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-tight">Upload</span>
                      <input id="imageFileUpload" type="file" accept="image/*" aria-invalid={!!imageUploadError} aria-describedby={imageUploadError ? "upload-error" : undefined} className="sr-only" onChange={handleImageUpload} />
                    </label>
                  </div>
                </div>
                {imageUploadError && <p id="upload-error" role="alert" className="text-xs text-red-400 mt-2 font-bold flex items-center gap-1"><AlertCircle size={10} /> {imageUploadError}</p>}
                <p className="text-xs text-neutral-400 mt-2 italic flex items-center gap-1">
                  <Info size={10} /> Tip: Use a vertical portrait. Photos up to 20MB are optimized automatically before sending.
                </p>
              </div>
              <fieldset disabled={!card.imageUrl} aria-labelledby="crop-controls-title" className="min-w-0 space-y-3 rounded-lg border border-neutral-700 p-3">
                <div className="flex flex-wrap items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ImageIcon size={12} className="text-neutral-400" />
                    <span id="crop-controls-title" className="text-xs font-black text-neutral-400 uppercase tracking-widest">Crop & Position</span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <button
                      type="button"
                      onClick={() => setShowCropModal(true)}
                      className="min-h-11 sm:hidden flex items-center gap-1.5 text-xs bg-[#00fb01] text-black px-3 py-2 rounded font-black uppercase tracking-tighter"
                    >
                      <ImageIcon size={12} />
                      Edit Position
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCard({ ...card, imageZoom: 1, imagePosition: { x: 0, y: 0 } });
                      }}
                      className="min-h-11 text-xs text-neutral-400 hover:text-white underline decoration-neutral-700"
                    >
                      Reset View
                    </button>
                  </div>
                </div>

                <div className="hidden sm:grid grid-cols-1 gap-4 overflow-hidden">
                  <div className="flex flex-col gap-4">
                    {/* Zoom Slider */}
                    <div>
                      <label htmlFor="imageZoomSlider" className="flex justify-between text-xs text-neutral-400 mb-1.5 font-bold">
                        <span>ZOOM</span>
                        <span className="text-neutral-300">{Math.round((card.imageZoom || 1) * 100)}%</span>
                      </label>
                      <input
                        id="imageZoomSlider"
                        type="range"
                        min="1"
                        max="4"
                        step="0.01"
                        value={card.imageZoom || 1}
                        onChange={(e) => handleChange('imageZoom', parseFloat(e.target.value))}
                        className="w-full min-h-11 cursor-pointer accent-[#00fb01]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {/* X Position */}
                      <div>
                        <label htmlFor="imagePosX" className="flex justify-between text-xs text-neutral-400 mb-1.5 font-bold">
                          <span>POS X</span>
                          <span className="text-neutral-300">{(card.imagePosition?.x || 0)}%</span>
                        </label>
                        <input
                          id="imagePosX"
                          type="range"
                          min="-100"
                          max="100"
                          step="1"
                          value={card.imagePosition?.x || 0}
                          onChange={(e) => handleChange('imagePosition', { ...(card.imagePosition || { x: 0, y: 0 }), x: parseInt(e.target.value) })}
                          className="w-full min-h-11 cursor-pointer accent-[#00fb01]"
                        />
                      </div>

                      {/* Y Position */}
                      <div>
                        <label htmlFor="imagePosY" className="flex justify-between text-xs text-neutral-400 mb-1.5 font-bold">
                          <span>POS Y</span>
                          <span className="text-neutral-300">{(card.imagePosition?.y || 0)}%</span>
                        </label>
                        <input
                          id="imagePosY"
                          type="range"
                          min="-100"
                          max="100"
                          step="1"
                          value={card.imagePosition?.y || 0}
                          onChange={(e) => handleChange('imagePosition', { ...(card.imagePosition || { x: 0, y: 0 }), y: parseInt(e.target.value) })}
                          className="w-full min-h-11 cursor-pointer accent-[#00fb01]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {!card.imageUrl && <p className="bb-muted text-sm">Choose an image to enable positioning.</p>}
              </fieldset>
            </div>
          </div>

          {/* Layout Controls */}
          <div className="bb-panel grid grid-cols-1 md:grid-cols-2 gap-4 p-3">
            <div>
              <label htmlFor="namePosition" className="block text-xs font-medium text-neutral-400 mb-1 uppercase">Name Position</label>
              <select
                id="namePosition"
                autoComplete="off"
                value={card.namePosition}
                onChange={(e) => handleChange('namePosition', e.target.value as CardPosition)}
                className={control}
              >
                {POSITION_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="statsPosition" className="block text-xs font-medium text-neutral-400 mb-1 uppercase">Stats Position</label>
              <select
                id="statsPosition"
                autoComplete="off"
                value={card.statsPosition}
                onChange={(e) => handleChange('statsPosition', e.target.value as CardPosition)}
                className={control}
              >
                {POSITION_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="min-w-0">
              <div className="mb-2 flex min-h-11 flex-wrap items-center justify-between gap-2">
                <label htmlFor={heightUnit === 'metric' ? 'heightMeters' : 'heightFeet'} className="text-sm font-bold">Height <span className="text-red-400">*</span></label>
                <div role="group" aria-label="Height units" className="inline-flex rounded-full border border-neutral-600 bg-neutral-950">
                  {(['metric', 'imperial'] as const).map(unit => <button key={unit} type="button" aria-pressed={heightUnit === unit} onClick={() => setHeightUnit(unit)} className="min-h-11 rounded-full px-3 text-xs font-bold text-neutral-300 aria-pressed:bg-[#00fb01] aria-pressed:text-black">{unit === 'metric' ? 'Meters' : 'Ft / in'}</button>)}
                </div>
              </div>
              <div className="space-y-2">
                {heightUnit === 'metric' ? <div className="flex items-center gap-2">
                  <input
                    id="heightMeters" {...fieldProps("heightMeters")}
                    type="number"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="1.78"
                    step="0.01"
                    min="1.00"
                    max="2.50"
                    value={cm}
                    onChange={(e) => updateHeightFromM(e.target.value)}
                    required
                    className={control}
                  />

                  <span className="text-sm text-neutral-400">m</span>
                </div> : <div className="flex items-center gap-2">
                  <input
                    aria-label="Height in feet" id="heightFeet"
                    {...fieldProps('heightMeters')} inputMode="numeric" required
                    type="number"
                    autoComplete="off"
                    placeholder="5"
                    min="3"
                    max="8"
                    value={ft}
                    onChange={(e) => updateHeightFromFtIn(e.target.value, inch)}
                    className={control}
                  />
                  <span className="text-sm text-neutral-400">ft</span>
                  <input
                    aria-label="Additional inches" id="heightInches"
                    {...fieldProps('heightMeters')} inputMode="numeric"
                    type="number"
                    autoComplete="off"
                    placeholder="10"
                    min="0"
                    max="11"
                    value={inch}
                    onChange={(e) => updateHeightFromFtIn(ft, e.target.value)}
                    className={control}
                  />
                  <span className="text-sm text-neutral-400">in</span>
                </div>}
                {feedback('heightMeters')}
                {card.height && !issues.heightMeters && <p className="text-sm text-neutral-300">≈ {heightUnit === 'metric' ? `${ft} ft ${inch} in` : `${cm} m`}</p>}
              </div>
            </div>

            <div className="min-w-0">
              <label htmlFor="shoeSize" className="mb-2 flex items-center gap-1 text-sm font-bold md:min-h-11">Shoe size <span className="text-red-400">*</span></label>
              <select id="shoeSize" {...fieldProps('shoeSize')} className={control} required value={card.shoeSize} onChange={event => handleChange('shoeSize', event.target.value)}>
                <option value="" disabled>Select your size</option>
                {SHOE_SIZE_ROWS.map(size => <option key={size.eu} value={size.eu}>EU {size.eu} · UK {size.uk} · US {size.us}</option>)}
              </select>
              {feedback('shoeSize')}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="pawsday" className="block text-xs font-medium text-neutral-400 mb-1 uppercase">
                Pawsday - Puppy Birthday (YYYY.MM) <span className="text-red-400">*</span>
              </label>
              <input
                id="pawsday" {...fieldProps("pawsday")}
                type="text"
                autoComplete="off"
                placeholder="2021.05"
                pattern="\d{4}\.\d{2}"
                value={card.birthdate}
                onChange={(e) => handlePawsdayChange(e.target.value)}

                required
                className={control}
              />
              {feedback("pawsday")}
              <p className="text-xs text-neutral-400 mt-1 italic">
                This should be the date you were born as a puppy (your pup pawsday), not your real birth date.
              </p>
            </div>
            <div>
              <label htmlFor={isCustomCountry ? "customCountryCode" : "country"} className="block text-xs font-medium text-neutral-400 mb-1 uppercase">
                Country <span className="text-red-400">*</span>
              </label>
              <div className="space-y-2">
                {!isCustomCountry ? (
                  <select
                    id="country" {...fieldProps("country")}
                    autoComplete="off"
                    value={card.country}
                    onChange={(e) => {
                      if (e.target.value === 'OTHER') {
                        setIsCustomCountry(true);
                        handleChange('country', '');
                      } else {
                        handleChange('country', e.target.value);
                      }
                    }}
                    required
                    className={control}
                  >
                    <option value="">Select...</option>
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name} ({c.code})
                      </option>
                    ))}
                    <option value="OTHER">+ Other / Custom</option>
                  </select>
                ) : (
                  <div className="flex flex-col gap-1 w-full">
                    <div className="flex gap-1">
                      <input
                        required aria-label="Custom country code" id="customCountryCode" {...fieldProps("country")}
                        type="text"
                        autoComplete="off"
                        placeholder="Country Code (e.g. FR, DE)"
                        className={control}
                        value={card.country}
                        onChange={(e) => handleChange('country', e.target.value.toUpperCase().slice(0, 3))}
                      />
                      <button
                        type="button"
                        onClick={() => setIsCustomCountry(false)}
                        className="px-2 py-1 text-xs bg-neutral-800 text-neutral-400 rounded hover:text-white"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                )}
                {feedback("country")}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="socialLink" className="block text-xs font-medium text-neutral-400 mb-1 uppercase">
              Social Link <span className="text-red-400">*</span>
            </label>
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-4">
                <label className="min-h-11 flex items-center gap-2 cursor-pointer bg-neutral-900 border border-neutral-700 px-3 py-2 rounded-lg hover:bg-neutral-800 transition-colors">
                  <input
                    type="radio"
                    name="socialPlatform"
                    checked={socialPlatform === 'instagram'}
                    onChange={() => setSocialPlatform('instagram')}
                    className="w-4 h-4 accent-[#00fb01]"
                  />
                  <Instagram size={14} className="text-neutral-300" />
                  <span className="text-xs text-neutral-300 font-bold">Instagram</span>
                </label>
                <label className="min-h-11 flex items-center gap-2 cursor-pointer bg-neutral-900 border border-neutral-700 px-3 py-2 rounded-lg hover:bg-neutral-800 transition-colors">
                  <input
                    type="radio"
                    name="socialPlatform"
                    checked={socialPlatform === 'other'}
                    onChange={() => setSocialPlatform('other')}
                    className="w-4 h-4 accent-[#00fb01]"
                  />
                  <Globe size={14} className="text-neutral-300" />
                  <span className="text-xs text-neutral-300 font-bold">Other</span>
                </label>
              </div>
              <input
                id="socialLink" {...fieldProps("socialLink")}
                type="text"
                autoComplete="off"
                placeholder={socialPlatform === 'instagram' ? "@username" : "linktr.ee/..."}
                value={card.socialLink}
                onChange={(e) => handleChange('socialLink', e.target.value)}
                required
                className={control}
              />
              {feedback("socialLink")}
            </div>
          </div>

          {/* Contact Preference */}
          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1 uppercase">
              How to contact you
            </label>
            <p className="text-xs text-neutral-300 mb-2">
              We prefer Instagram — Telegram only if you don't have Instagram.
            </p>
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                <label className={`min-h-11 flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg border transition-colors ${contactPlatform === 'instagram' ? 'bg-neutral-800 border-neutral-600' : 'bg-neutral-900 border-neutral-700 hover:bg-neutral-800'}`}>
                  <input
                    type="radio"
                    name="contactPlatform"
                    checked={contactPlatform === 'instagram'}
                    onChange={() => setContactPlatform('instagram')}
                    className="w-4 h-4 accent-[#00fb01]"
                  />
                  <Instagram size={14} className="text-neutral-300" />
                  <span className="text-xs text-neutral-300 font-bold">Instagram</span>
                  <span className="text-xs text-neutral-300 font-semibold">Preferred</span>
                </label>
                <label className={`min-h-11 flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg border transition-colors ${contactPlatform === 'telegram' ? 'bg-neutral-800 border-neutral-600' : 'bg-neutral-900 border-neutral-700 hover:bg-neutral-800'}`}>
                  <input
                    type="radio"
                    name="contactPlatform"
                    checked={contactPlatform === 'telegram'}
                    onChange={() => setContactPlatform('telegram')}
                    className="w-4 h-4 accent-[#00fb01]"
                  />
                  <span className="text-neutral-300 font-bold text-xs">✈</span>
                  <span className="text-xs text-neutral-300 font-bold">Telegram</span>
                </label>
              </div>
              {contactPlatform === 'telegram' && (
                <div className="space-y-1">
                  <label htmlFor="telegramHandle" className="text-sm font-bold">Telegram handle</label>
                  <input
                    id="telegramHandle"
                    type="text"
                    autoComplete="off"
                    placeholder="@telegram_username"
                    value={card.telegramHandle || ''}
                    onChange={(e) => handleChange('telegramHandle', e.target.value)}
                    className={control}
                  />
                  <p className="text-xs text-neutral-300">Only if you really don't have Instagram.</p>
                </div>
              )}
              {contactPlatform === 'instagram' && socialPlatform === 'other' && (
                <div className="space-y-1">
                  <label htmlFor="instagramHandle" className="text-sm font-bold">Instagram handle</label>
                  <input
                    id="instagramHandle"
                    type="text"
                    autoComplete="off"
                    placeholder="@instagram_username"
                    value={card.instagramHandle || ''}
                    onChange={(e) => handleChange('instagramHandle', e.target.value)}
                    className={control}
                  />
                  <p className="text-xs text-neutral-300">Your Linktree is set as social — enter your Instagram so we can contact you.</p>
                </div>
              )}
            </div>
          </div>

        </div>

        </div>
        <section hidden={step !== 'bones'} id="bones" tabIndex={-1} aria-labelledby="bones-title" className="bb-panel scroll-mt-24 min-w-0 p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 id="bones-title" className="bb-ribbon px-3 py-1.5 text-lg">Bone values</h3>
            <span className="text-sm font-bold tabular-nums">{totalBones} / 70 max</span>
          </div>
          <div className="grid min-w-0 gap-y-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12">
            {([
              ['Gear Group A', 'gear', GEAR_CATEGORIES.slice(0, 4)],
              ['Gear Group B', 'gear', GEAR_CATEGORIES.slice(4)],
              ['Into Group A', 'kinks', KINKS_CATEGORIES.slice(0, 6)],
              ['Into Group B', 'kinks', KINKS_CATEGORIES.slice(6)],
            ] as const).map(([title, category, items]) => (
              <div key={title} className="min-w-0">
                <h4 className="border-b border-neutral-600 pb-2 text-xs font-bold uppercase tracking-widest text-neutral-300">{title}</h4>
                {items.map(item => {
                  const value = card[category][item] || 0;
                  const expanded = activeInfo === item;
                   return <fieldset key={item} className="mt-2 min-w-0 max-w-[16.5rem]">
                    <legend className="sr-only">{item}, bone value</legend>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button type="button" aria-label={`About ${item}`} aria-expanded={expanded} onClick={() => setActiveInfo(expanded ? null : item)} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold">{item} <Info size={15}/></button>
                      <span className="text-xs tabular-nums text-neutral-300">{value} / 5</span>
                    </div>
                    {expanded && <p className="mb-2 border-l-2 border-[#00fb01] pl-3 text-sm text-neutral-300">{KINK_DESCRIPTIONS[item] || GEAR_DESCRIPTIONS[item]}</p>}
                     <div className="grid grid-cols-6">
                       {[0,1,2,3,4,5].map(v => <label key={v} className="group relative flex min-h-11 min-w-0 cursor-pointer items-center justify-center">
                        <input type="radio" name={`bones-${item}`} checked={value === v} aria-label={`${item}: ${v} bones`} onChange={() => handleMatrixChange(category, item, v)} className="sr-only" />
                         <span className={`flex h-8 w-[calc(100%-4px)] max-w-9 items-center justify-center rounded border text-xs group-has-[:focus-visible]:outline group-has-[:focus-visible]:outline-2 group-has-[:focus-visible]:outline-[#00fb01] ${v > 0 && v <= value ? 'border-[#365c2e] bg-[#213a1e] text-[#a4ed91]' : 'border-neutral-600 bg-neutral-950 text-neutral-300'}`}>
                           {v === 0 ? '0' : <Bone size={15} className={v <= value ? 'fill-current' : ''} />}
                         </span>
                      </label>)}
                    </div>
                  </fieldset>;
                })}
              </div>
            ))}
          </div>
          <p className="mt-6 border-t border-neutral-600 pt-4 text-sm font-bold">Gear {gearTotal} + Into {kinksTotal} = {totalBones} bones</p>
          {isOverLimit && <p role="alert" className="text-sm text-red-300">Remove {totalBones - 70} bones to reach the 70-bone limit.</p>}
          {/* DOG TRICKS SECTION */}
          {isUnder50 && (
            <div className={`mt-4 p-4 rounded-lg border transition-colors ${card.dogTricksPermission ? 'bg-neutral-800 border-neutral-600' : 'bg-neutral-900/50 border-neutral-700'}`}>
              <div className="flex items-start gap-3 mb-3">
                <input
                  type="checkbox"
                  aria-labelledby="dog-tricks-label" aria-describedby="dog-tricks-help" checked={card.dogTricksPermission}
                  onChange={(e) => handleChange('dogTricksPermission', e.target.checked)}
                  className="mt-1 accent-[#00fb01] cursor-pointer w-4 h-4"
                />
                <div>
                  <h5 id="dog-tricks-label" className="text-sm font-bold">Bones Under 50 Balance</h5>
                  <p id="dog-tricks-help" className="text-sm text-neutral-300 leading-tight mt-0.5">
                    Check this box if you agree to perform Dog Tricks to balance your card strength.
                  </p>
                </div>
              </div>

              {card.dogTricksPermission && (
                <div className="mt-3 pl-7 animate-in fade-in slide-in-from-top-2">
                  <div className="flex flex-wrap items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-neutral-300">
                      <Dog size={14} className="fill-current" />
                      <span className="text-xs font-bold">
                        Required: Select {requiredTricks} Dog Trick{requiredTricks !== 1 && 's'} (1 per 4 missing bones)
                      </span>
                    </div>
                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                      (card.dogTricks || []).length >= requiredTricks
                        ? 'bg-green-900/50 text-green-300'
                        : 'bg-neutral-800 text-neutral-300'
                    }`}>
                      {(card.dogTricks || []).length}/{requiredTricks}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { name: 'Equalizer', type: 'Defense', effect: 'Same Bone count as Attacker' },
                      { name: 'Imposter', type: 'Attack + Defense', effect: 'Use any other card (same attribute) in your hand' },
                      { name: 'Trickster', type: 'Attack + Defense', effect: 'Name any other attribute from the same category' },
                      { name: 'Whatever', type: 'Defense', effect: 'Put 3 rows at Bone Count 0' },
                      { name: 'Ignore', type: 'Defense', effect: 'Only Counter Attack/Defense Bones count now' },
                      { name: 'Dom', type: 'Defense', effect: 'Force Attacker to change their chosen category' },
                      { name: 'Vers', type: 'Attack + Defense', effect: 'Redirect to any adjacent attribute' },
                      { name: 'Gag', type: 'Defense', effect: 'Gagged at Counterdefense' },
                      { name: 'Caught', type: 'Defense', effect: 'Defense = 3; 5+ attack sends card to horny jail' },
                      { name: 'Headspace', type: 'Defense', effect: "Use Attacker's Bone Count +1 on defense" },
                    ].map((trick) => {
                      const selected = (card.dogTricks || []).includes(trick.name);
                      const maxReached = (card.dogTricks || []).length >= requiredTricks;
                      const disabled = !selected && maxReached;
                      return (
                        <label
                          key={trick.name}
                          className={`flex items-start gap-2 p-2 rounded-md border cursor-pointer transition-colors ${
                            selected
                              ? 'bg-neutral-800 border-neutral-600'
                              : disabled
                              ? 'bg-neutral-900/20 border-neutral-700/30 opacity-40 cursor-not-allowed'
                              : 'bg-neutral-900/40 border-neutral-700/50 hover:border-neutral-600 hover:bg-neutral-800'
                          }`}
                        >
                          <input
                            type="checkbox"
                            className="mt-0.5 accent-[#00fb01] cursor-pointer shrink-0"
                            checked={selected}
                            disabled={disabled}
                            onChange={() => {
                              const current = card.dogTricks || [];
                              if (selected) {
                                handleChange('dogTricks', current.filter((t: string) => t !== trick.name));
                              } else if (!maxReached) {
                                handleChange('dogTricks', [...current, trick.name]);
                              }
                            }}
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs font-bold text-neutral-300">{trick.name}</span>
                              <span className="text-xs px-1 py-0.5 rounded bg-neutral-800 text-neutral-300">{trick.type}</span>
                            </div>
                            <p className="text-xs text-neutral-300 leading-tight mt-0.5">{trick.effect}</p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-neutral-300">Short by {missingBones} bones</span>
                    {(card.dogTricks || []).length >= requiredTricks && (
                      <span className="text-xs text-green-400 font-bold">✓ Selection complete</span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

        </section>
        <section hidden={step !== 'consent'} id="consent" tabIndex={-1} aria-labelledby="consent-title" className="bb-panel scroll-mt-24 min-w-0 space-y-4 p-4 sm:p-6">
          <h3 id="consent-title" className="bb-ribbon inline-block px-3 py-1.5 text-lg">Consent &amp; terms</h3>
          {/* Scrollable T&C box */}
          <div className="bb-tile overflow-hidden">
            <div className="px-4 py-3 bg-white/5 border-b border-white/15 flex items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wide">🐾 BoneBattle – Consent & Terms of Use</span>
            </div>
            <div tabIndex={0} role="region" aria-label="Full terms of use" className="h-52 overflow-y-auto px-4 py-3 text-xs text-neutral-300 leading-relaxed space-y-3 scrollbar-thin scrollbar-thumb-neutral-600">

              <div>
                <p className="font-semibold text-neutral-100 mb-1">1. Copyright &amp; Image Rights</p>
                <p><span className="text-neutral-300">●</span> <span className="font-medium text-neutral-200">Image Source:</span> You confirm that you possess the unrestricted copyright and usage rights for the submitted photo (or that you have the photographer's explicit permission for use within the context of BoneBattle).</p>
                <p className="mt-1"><span className="text-neutral-300">●</span> <span className="font-medium text-neutral-200">Waiver of Liability:</span> You indemnify and hold the creator (BoneBattleCards) harmless from any third-party claims arising from the unauthorized use of the provided image material.</p>
              </div>

              <div>
                <p className="font-semibold text-neutral-100 mb-1">2. Consent for Use (Physical &amp; Promo) – Basic Consent</p>
                <p>By submitting your data for the creation of your card, you consent to the following uses:</p>
                <p className="mt-1"><span className="text-neutral-300">●</span> <span className="font-medium text-neutral-200">Card Design:</span> The processing of your data (name, stats, kinks) and your image for the creation of the digital print template.</p>
                <p className="mt-1"><span className="text-neutral-300">●</span> <span className="font-medium text-neutral-200">Promotion:</span> The display of your card for promotional purposes on social media (e.g., Instagram).</p>
                <p className="mt-1"><span className="text-neutral-300">●</span> <span className="font-medium text-neutral-200">Starter Packs:</span> The use of your card in physical "Starter Packs" (randomized card sets) produced by BoneBattleCards and distributed at events or via mail. This consent remains valid even if BoneBattle is later registered as a formal business.</p>
              </div>

              <div>
                <p className="font-semibold text-neutral-100 mb-1">3. Online Game &amp; Database – Optional Opt-In</p>
                <p>You decide for yourself whether your data will also be processed in the online version of BoneBattle. Without explicit consent, your card will remain a physical collectible only.</p>
              </div>

              <div>
                <p className="font-semibold text-neutral-100 mb-1">4. Design Protection &amp; Integrity</p>
                <p><span className="text-neutral-300">●</span> <span className="font-medium text-neutral-200">Prohibition of Changes:</span> It is not permitted to independently modify or manipulate the BoneBattle card design (content, layout, typography, graphics, etc.).</p>
                <p className="mt-1"><span className="text-neutral-300">●</span> <span className="font-medium text-neutral-200">Printing Rights:</span> You are authorized to print the card finalized by BoneBattleCards for private purposes. This authorization expires automatically upon revocation of this consent.</p>
                <p className="mt-1"><span className="text-neutral-300">●</span> <span className="font-medium text-neutral-200">Update Service:</span> Changes to data or images are made exclusively by BoneBattleCards. Official update windows (approx. 2× per year) will be offered for this purpose.</p>
              </div>

              <div>
                <p className="font-semibold text-neutral-100 mb-1">5. Revocation &amp; Data Privacy</p>
                <p><span className="text-neutral-300">●</span> <span className="font-medium text-neutral-200">Right of Revocation:</span> You may revoke this consent at any time with effect for the future. In the event of a revocation, your card will be deleted from the online system and removed from future print runs of the Starter Packs. Physical cards already produced or distributed are excluded from the revocation.</p>
                <p className="mt-1"><span className="text-neutral-300">●</span> <span className="font-medium text-neutral-200">Data Minimization:</span> Your data will be used exclusively for the purposes stated above and will not be passed on to uninvolved third parties.</p>
              </div>

            </div>
          </div>

          {/* Mandatory consent checkbox */}
          <div className={`flex items-start gap-3 p-3 rounded-lg border ${!card.termsConsent ? 'bg-red-900/20 border-red-500/50' : 'bg-neutral-800 border-neutral-600'}`}>
            <input
              type="checkbox"
              id="consent-terms"
              checked={card.termsConsent}
              onChange={(e) => handleChange('termsConsent', e.target.checked)}
              required
              className="mt-0.5 cursor-pointer w-5 h-5 accent-[#00fb01] shrink-0"
            />
            <label htmlFor="consent-terms" className="text-sm text-neutral-300 cursor-pointer">
              <span className="text-red-400">*</span> I have read and agree to the <span className="font-semibold text-neutral-300">BoneBattle Terms of Use</span>, including sections 1–2 (image rights &amp; basic consent) and sections 4–5 (design protection &amp; data privacy).
            </label>
          </div>

          {/* Optional opt-ins — Section 3 */}
          <div className="rounded-lg border border-neutral-700 bg-neutral-900/40 px-4 py-3 space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2">Section 3 – Online Game Opt-Ins <span className="text-neutral-400 normal-case font-normal">(optional)</span></p>

            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={card.isCollectable ?? false}
                onChange={(e) => handleChange('isCollectable', e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#00fb01] shrink-0"
              />
              <span className="text-sm text-neutral-300 group-hover:text-neutral-100 transition-colors">
                <span className="font-medium text-neutral-200">Collectable</span> — My card may be displayed in the public online gallery/collection.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={card.isOnlinePlayable ?? false}
                onChange={(e) => handleChange('isOnlinePlayable', e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#00fb01] shrink-0"
              />
              <span className="text-sm text-neutral-300 group-hover:text-neutral-100 transition-colors">
                <span className="font-medium text-neutral-200">Online Playable</span> — My card may be used actively in online battles and leaderboards.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={card.isAllowTrades ?? false}
                onChange={(e) => handleChange('isAllowTrades', e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#00fb01] shrink-0"
              />
              <span className="text-sm text-neutral-300 group-hover:text-neutral-100 transition-colors">
                <span className="font-medium text-neutral-200">Tradeable</span> — My card may be used for digital trade requests between users.
              </span>
            </label>
          </div>

          {/* Creator decision consent */}
          <div className={`flex items-start gap-3 p-3 rounded-lg border ${!card.decisionConsent ? 'bg-red-900/20 border-red-500/50' : 'bg-neutral-800/40 border-neutral-600/50'}`}>
            <input
              type="checkbox"
              id="consent-preview"
              checked={card.decisionConsent}
              onChange={(e) => handleChange('decisionConsent', e.target.checked)}
              required
              className="mt-0.5 cursor-pointer w-5 h-5 accent-[#00fb01] shrink-0"
            />
            <label htmlFor="consent-preview" className="text-sm text-neutral-300 cursor-pointer">
              <span className="text-red-400">*</span> I understand this is a card preview and an approved BoneBattleCards creator creates the final official card and makes the final decision on element positioning.
            </label>
          </div>

        </section>
      {/* Crop Modal for Mobile */}
      {showCropModal && (
        <EditorDialog titleId="crop-title" onDismiss={() => setShowCropModal(false)} dismissBackdrop className="max-w-md">
          <div className="space-y-4 p-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <h3 id="crop-title" data-dialog-heading tabIndex={-1} className="text-lg font-bold text-white flex items-center gap-2">
                <ImageIcon size={16} className="text-neutral-300" />
                <span>Adjust Image</span>
              </h3>
              <button
                onClick={() => setShowCropModal(false)}
                aria-label="Close image editor" type="button" className="min-h-11 min-w-11 flex items-center justify-center bg-neutral-800/50 p-1.5 rounded-full text-neutral-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3">
              <div className="bg-black/20 px-3 py-2.5 rounded-lg border border-white/5">
                <div className="flex justify-between text-xs text-neutral-400 mb-2 font-bold uppercase tracking-wider">
                  <span>Zoom Level</span>
                  <span className="text-neutral-300 bg-neutral-800 px-1.5 py-0.5 rounded text-xs">{Math.round((card.imageZoom || 1) * 100)}%</span>
                </div>
                <input
                  type="range" aria-label="Zoom level"
                  min="0.5"
                  max="4"
                  step="0.01"
                  value={card.imageZoom || 1}
                  onChange={(e) => handleChange('imageZoom', parseFloat(e.target.value))}
                  className="w-full min-h-11 cursor-pointer accent-[#00fb01]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-black/20 px-3 py-2.5 rounded-lg border border-white/5">
                  <div className="flex justify-between text-xs text-neutral-400 mb-1.5 font-bold uppercase">
                    <span>Move X</span>
                    <span className="text-neutral-300">{(card.imagePosition?.x || 0)}%</span>
                  </div>
                  <input
                    type="range" aria-label="Move X"
                    min="-100"
                    max="100"
                    step="1"
                    value={card.imagePosition?.x || 0}
                    onChange={(e) => handleChange('imagePosition', { ...(card.imagePosition || { x: 0, y: 0 }), x: parseInt(e.target.value) })}
                    className="w-full min-h-11 cursor-pointer accent-[#00fb01]"
                  />
                </div>

                <div className="bg-black/20 px-3 py-2.5 rounded-lg border border-white/5">
                  <div className="flex justify-between text-xs text-neutral-400 mb-1.5 font-bold uppercase">
                    <span>Move Y</span>
                    <span className="text-neutral-300">{(card.imagePosition?.y || 0)}%</span>
                  </div>
                  <input
                    type="range" aria-label="Move Y"
                    min="-100"
                    max="100"
                    step="1"
                    value={card.imagePosition?.y || 0}
                    onChange={(e) => handleChange('imagePosition', { ...(card.imagePosition || { x: 0, y: 0 }), y: parseInt(e.target.value) })}
                    className="w-full min-h-11 cursor-pointer accent-[#00fb01]"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowCropModal(false)}
              type="button" className="bb-action w-full"
            >
              Apply Changes
            </button>
          </div>
        </EditorDialog>
      )}
    </div>
  );
};

export default CardForm;
