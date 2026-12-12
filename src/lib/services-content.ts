// Long-form content for each treatment page.
// Fill in the fields per service. Any field left as an empty string / empty
// array will be hidden on the page — no need to delete sections you don't use.

export type ServiceFaq = { question: string; answer: string };

export type ServiceContent = {
  slug: string;              // must match SERVICES slug in src/lib/site.ts
  tagline: string;           // 1 short sentence under the H1
  overview: string;          // 1–3 paragraphs, plain prose
  howItWorks: string;        // 1–3 paragraphs
  benefits: string[];        // bullet points
  idealFor: string[];        // bullet points
  whatToExpect: string;      // 1–2 paragraphs (session flow, feel, downtime)
  aftercare: string;         // 1–2 paragraphs
  duration: string;          // e.g. "45–60 minutes per session"
  sessions: string;          // e.g. "6–10 sessions recommended"
  faqs: ServiceFaq[];        // shown in an accordion
  disclaimer?: string;       // optional safety / results-vary note
  options?: ServiceOption[]; // optional "Options and use cases" cards
};

export type ServiceOption = {
  name: string;              // e.g. "GHK-Cu"
  summary: string;           // what it is, 1–2 sentences
  useCases: string[];        // what clients ask for it for
  note?: string;             // caution / evidence note
};

export const SERVICES_CONTENT: Record<string, ServiceContent> = {
  "fat-melting": {
    slug: "fat-melting",
    tagline: "Target small areas of resistant fat and improve body contour",
    overview: "Fat melting is a broad term for non surgical and minimally invasive treatments designed to reduce or reshape selected pockets of fat. Depending on the treatment area, skin condition and your suitability, Melt Elite Aesthetics may recommend ultrasonic cavitation, radiofrequency body contouring, Endolift or a combination of appropriate techniques. These treatments are intended to refine body contours rather than produce major weight loss. A consultation is required to determine which option may be suitable and what level of change would be realistic.",
    howItWorks: "Fat reduction treatments use different forms of controlled energy or tissue treatment to target localised fat. Some methods may disrupt or damage selected fat cells so their contents can be gradually processed by the body. Others primarily tighten the surrounding tissue, encourage collagen activity or improve the visible shape of the area. Your treatment begins with a body assessment, followed by a personalised recommendation based on the location and depth of the fat, skin firmness, medical history and desired outcome.",
    benefits: ["May reduce the appearance of small pockets of resistant fat",
    "Refines the contour of selected areas",
    "May improve definition around the waist, abdomen or jawline",
    "Supports a smoother and more balanced body shape",
    "May improve skin firmness when combined with a tightening treatment",
    "Can complement a wider body contouring programme",
    "May support visible contour improvements after weight loss"],
    idealFor: ["Lower or upper abdominal fullness",
    "Fat around the waist and love handles",
    "Small areas of back or bra line fullness",
    "Upper arm fullness",
    "Inner or outer thigh fullness",
    "Small pockets of fat around the hips",
    "Fullness beneath the chin",
    "Reduced jawline definition",
    "Localised fat remaining after weight loss",
    "Uneven contours following changes in body weight"],
    whatToExpect: "The treatment experience depends on the method selected. External body contouring may involve a handheld applicator being moved across the skin while your comfort and the treatment area are monitored. You may experience warmth, pressure, vibration, tingling, pulling or temporary tenderness. Ultrasonic cavitation may also produce a ringing sound during treatment. Endolift follows a different clinical process because a fine laser fibre is introduced beneath the skin and may require local anaesthetic. Results generally develop gradually, and temporary swelling or fluid changes may initially affect the appearance of the treated area.",
    aftercare: "Aftercare will depend on the treatment performed. You may be advised to keep the area clean, maintain normal hydration unless medically restricted, resume light movement, avoid excessive heat and avoid rubbing sensitive skin. Compression garments, temporary exercise restrictions or additional recovery instructions may apply after minimally invasive treatment. Continue balanced eating and regular physical activity to help maintain your results. Contact Melt Elite Aesthetics if you develop severe pain, blistering, unusual discolouration, worsening swelling, fever or another unexpected reaction. The instructions provided by your practitioner should always take priority.",
    duration: "Treatment time varies according to the method selected, the size and number of areas being treated and whether techniques are being combined. Your expected appointment length will be confirmed during consultation.",
    sessions: "The number of sessions depends on the treatment, area and intended result. External treatments such as ultrasonic cavitation may be recommended as a spaced series, while some minimally invasive procedures may involve one treatment followed by a review. Additional sessions should be based on reassessment and how your body responds rather than a fixed package alone.",
    faqs: [{
      question: "When may I notice a difference?",
      answer: "Some clients may notice temporary changes in the shape or feel of the area shortly after treatment. Meaningful fat reduction generally develops gradually as the body responds. Timing may be influenced by the selected treatment, amount and depth of fat, skin firmness, weight stability, lifestyle and the number of sessions completed."
    },
    {
      question: "How long may the results last?",
      answer: "Results may be maintained for an extended period, but the remaining fat cells can still enlarge if body weight increases. Stable weight, balanced nutrition, regular physical activity, adequate sleep and suitable maintenance treatments may help preserve the outcome."
    },
    {
      question: "Does fat reduction hurt?",
      answer: "Many external treatments produce manageable sensations such as warmth, pressure, vibration or tenderness. Endolift may involve local anaesthetic and can cause temporary swelling, tenderness or bruising. Tell your practitioner immediately if you experience burning, sharp pain or anything unusual."
    },
    {
      question: "Is there downtime?",
      answer: "External treatments often require little interruption to normal activities. Temporary redness, warmth, tenderness, swelling, bruising, tingling, numbness or skin sensitivity may occur. Minimally invasive treatments such as Endolift may require more recovery time and specific aftercare."
    },
    {
      question: "Is fat melting a weight-loss treatment?",
      answer: "No. Fat melting is intended to refine selected areas of localised fat rather than treat general weight gain or produce major weight loss. It does not replace exercise, balanced nutrition or medically supervised weight management."
    },
    {
      question: "Are fat reduction treatments safe?",
      answer: "Non surgical fat reduction may be performed safely when the client is appropriately assessed and suitable equipment is used by a properly trained practitioner. However, every treatment carries possible risks. The risks associated with the specific method should be explained before consent."
    },
    {
      question: "Who may require medical clearance or postponed treatment?",
      answer: "Treatment may need to be postponed or medically cleared if you are pregnant or breastfeeding, have an active infection, unexplained lump, hernia, bleeding disorder, uncontrolled diabetes, reduced sensation, liver or kidney disease, implanted electronic device, recent surgery, significant circulatory condition or another condition that could affect treatment or recovery."
    }],
  },
  "skin-tightening": {
    slug: "skin-tightening",
    tagline: "Advanced skin tightening and fat reduction from beneath the skin",
    overview: "Endolift is a minimally invasive laser treatment designed to tighten loose tissue, stimulate collagen production and reduce small pockets of localised fat. A fine optical fibre delivers controlled laser energy beneath the skin, allowing selected facial and body areas to be treated without traditional surgical incisions. Endolift is intended for contour refinement and modest fat reduction rather than major weight loss or surgical-level lifting. A consultation is required to determine whether it is appropriate for your skin, concerns and desired outcome.",
    howItWorks: "Following an assessment, the selected treatment areas are carefully mapped, cleansed and prepared. Local anaesthesia or other comfort measures may be used when appropriate. A sterile, single-use optical microfibre is then introduced beneath the skin through a very small entry point. Controlled laser energy is delivered directly to the targeted tissue to encourage tightening, stimulate new collagen production and reduce localised fat where appropriate. The fibre is removed after treatment, and the area is examined before personalised aftercare instructions are provided.",
    benefits: ["Tightens loose skin and underlying tissue",
    "Stimulates the production of new collagen",
    "May improve mild to moderate skin laxity",
    "May reduce small pockets of localised fat",
    "Improves facial and body definition",
    "Supports a firmer and smoother appearance",
    "May refine the jawline and lower face",
    "Provides a minimally invasive alternative for selected concerns",
    "Can complement a broader body contouring programme"],
    idealFor: ["Loose or mildly sagging skin",
    "Reduced jawline definition",
    "Fullness beneath the chin",
    "Early jowling",
    "Age-related changes in facial shape",
    "Small pockets of resistant fat",
    "Loose skin following changes in body weight",
    "Areas requiring greater firmness or definition",
    "Loose skin around the neck or lower face",
    "Selected areas of the abdomen, upper arms or thighs",
    "Fullness around the bra line, back or flanks",
    "Clients seeking improvement without traditional surgery"],
    whatToExpect: "Your appointment begins with an assessment of your skin, underlying tissue, localised fat, medical history and desired result. During treatment, you may feel pressure, warmth or movement beneath the skin. The procedure is carefully controlled according to the area, tissue condition and intended outcome. Temporary swelling, redness, tenderness, bruising, tightness, sensitivity, numbness or mild unevenness may occur while the area settles. Some improvement may be noticeable following treatment, but further tightening and definition may develop gradually over the following weeks and months as collagen production increases.",
    aftercare: "Follow the personalised instructions provided by your medical practitioner. You may be advised to keep the treatment area clean, avoid rubbing or placing unnecessary pressure on sensitive tissue and temporarily avoid strenuous exercise, excessive heat, alcohol or certain skincare products. Medication, compression garments or additional precautions may be recommended depending on the area treated. Attend your scheduled progress review and contact Melt Elite Aesthetics promptly if you experience severe or worsening pain, excessive swelling, unusual discolouration, blistering, bleeding, fever, discharge or another unexpected reaction.",
    duration: "Procedure time varies according to the size, location and number of areas being treated. Your expected appointment length, preparation requirements and recovery period will be explained during your consultation.",
    sessions: "Some clients may achieve their desired improvement after one Endolift procedure. Others may benefit from additional treatment or a different approach. Recommendations are based on the condition of the tissue, the area being treated, your response and the result you would reasonably like to achieve.",
    faqs: [{
      question: "When may I see results?",
      answer: "Some tightening or improvement in definition may be noticeable after treatment. Results can continue developing over the following weeks and months as new collagen is produced and temporary swelling settles. The speed and extent of improvement vary between clients."
    },
    {
      question: "Is Endolift a weight-loss treatment?",
      answer: "No. Endolift is intended to tighten selected areas, improve definition and reduce modest pockets of localised fat. It is not designed for general weight loss, large-volume fat removal or the treatment of obesity."
    },
    {
      question: "Is Endolift painful?",
      answer: "Comfort levels vary. You may feel warmth, pressure or movement beneath the skin during the procedure. Local anaesthesia or other appropriate comfort measures may be used, and your medical team will monitor you throughout treatment."
    },
    {
      question: "Is there downtime?",
      answer: "Endolift is minimally invasive, but a recovery period should still be expected. Temporary swelling, redness, bruising, tenderness, tightness, sensitivity, numbness or mild unevenness may occur. Downtime depends on the treatment area, procedure intensity and your body’s response."
    },
    {
      question: "How many treatments will I need?",
      answer: "Some clients may require only one procedure, while others may benefit from additional treatment or a complementary approach. Your plan will be based on reassessment and your response rather than automatically recommending more sessions."
    },
    {
      question: "Can Endolift be performed on the face and body?",
      answer: "Yes, where medically appropriate. Facial areas may include the jawline, lower face, jowls, cheeks, neck and beneath the chin. Selected body areas may include the abdomen, upper arms, inner thighs, knees, back, bra-line area and flanks."
    },
    {
      question: "Is Endolift safe?",
      answer: "Endolift may be performed safely when the client is properly assessed and the procedure is carried out by trained medical professionals using appropriate equipment, sterile single-use fibres and established protocols. Possible complications include burns, infection, bleeding, pigmentation changes, altered sensation, contour irregularities, asymmetry, scarring and injury to nearby tissue."
    },
    {
      question: "Who may not be suitable for Endolift?",
      answer: "Treatment may not be appropriate if you are pregnant or breastfeeding, have an active infection or open wound, a bleeding or clotting disorder, uncontrolled diabetes, impaired healing, abnormal scarring, certain implanted medical devices or a significant underlying medical condition. Blood-thinning medication, recent treatment in the same area or expectations of surgical-level lifting may also affect suitability."
    }],
  },
  "anti-aging": {
    slug: "anti-aging",
    tagline: "Support firmer, smoother and healthier-looking skin",
    overview: "Non surgical anti ageing treatments are designed to soften visible signs of ageing and improve the overall quality of the skin without traditional surgery. Depending on your concerns, treatment may focus on hydration, collagen support, firmness, pigmentation, facial definition, texture or brightness. At Melt Elite Aesthetics, your skin is assessed before treatment so that recommendations reflect its present condition, your health history and the improvement you would realistically like to achieve.",
    howItWorks: "Anti ageing care may involve one carefully selected treatment or a planned combination of techniques. Depending on your skin and the services considered suitable, this may include radiofrequency skin firming, microcurrent treatment, LED light therapy, rejuvenating facials, chemical exfoliation, ultrasound based treatment or another collagen supporting procedure. These methods work in different ways to hydrate the skin, support renewal, encourage collagen activity, improve firmness or address uneven tone and texture. Your practitioner will explain what each recommended procedure is intended to improve before treatment begins.",
    benefits: ["May soften the appearance of fine lines",
    "Supports firmer-looking skin",
    "May encourage collagen and elastin activity",
    "Improves skin hydration and softness",
    "May refine uneven texture and visible pores",
    "Supports a brighter and more refreshed complexion",
    "May improve selected pigmentation concerns",
    "Can enhance facial firmness and definition",
    "Supports the overall quality and condition of mature skin",
    "Provides personalised care without traditional surgery"],
    idealFor: ["Fine lines and mild wrinkles",
    "Reduced skin firmness",
    "Early facial sagging",
    "Dull or tired-looking skin",
    "Dryness and dehydration",
    "Uneven skin texture",
    "Enlarged or visible pores",
    "Sun-related skin changes",
    "Uneven pigmentation",
    "Reduced jawline definition",
    "Crepey-looking skin",
    "Changes affecting the neck and upper chest",
    "A general loss of brightness or vitality"],
    whatToExpect: "Your appointment begins with an assessment of your skin type, sensitivity, hydration, texture, firmness, pigmentation, facial structure, current skincare and relevant health history. The treatment area will usually be cleansed before an appropriate gel, serum, protective layer or treatment product is applied. Depending on the procedure selected, you may experience gentle warmth, cooling, pressure, tingling, mild vibration, temporary tightness, light stinging or facial muscle movement. Your practitioner will monitor your comfort and skin response throughout the session. Some treatments may produce an immediate refreshed appearance, while improvements involving collagen, firmness or skin renewal generally develop more gradually.",
    aftercare: "Aftercare will depend on the procedure performed and your skin’s response. You may be instructed to keep the area clean, use gentle skincare, apply a suitable moisturiser and protect exposed skin with sunscreen. Avoid unnecessary heat, direct sun exposure, picking, rubbing or exfoliating sensitive skin. Strong acids, retinoids, active ingredients and heavy makeup may need to be paused for the period advised. Maintain normal hydration unless medically restricted. Contact Melt Elite Aesthetics if you experience blistering, severe pain, worsening swelling, unusual discolouration or another unexpected reaction. Instructions provided during your appointment should always take priority.",
    duration: "Appointment length varies according to the treatment selected, the areas being treated and whether more than one suitable technique is included. Your expected treatment and recovery time will be explained during consultation.",
    sessions: "Some clients may notice a refreshed appearance after one facial or hydrating treatment. Procedures intended to improve collagen activity, firmness, pigmentation or texture may require a carefully spaced series. The number of appointments will depend on your skin, the concern being addressed, the selected procedure, recovery requirements and your response. Occasional maintenance may be recommended where appropriate.",
    faqs: [{
      question: "When may I notice a difference?",
      answer: "Some treatments may leave the skin looking brighter, smoother or more hydrated shortly after the appointment. Improvements involving collagen production, firmness or skin renewal usually develop over a longer period. The timing and extent of change depend on your skin, general health, treatment type, lifestyle and consistency with the recommended plan."
    },
    {
      question: "How long may the results last?",
      answer: "The duration of improvement depends on the procedure and concern being treated. Sun protection, suitable skincare, healthy lifestyle habits and occasional maintenance may help preserve your results. However, no aesthetic procedure can permanently stop natural ageing, facial movement, hormonal changes or future environmental damage."
    },
    {
      question: "Do anti ageing treatments hurt?",
      answer: "Many non surgical treatments cause little discomfort, although the experience varies. You may feel warmth, tingling, pressure or temporary sensitivity. Procedures using stronger energy or deeper exfoliation may feel more intense. Tell your practitioner immediately if you experience burning, sharp pain or unexpected discomfort."
    },
    {
      question: "Is there downtime?",
      answer: "Many treatments allow you to resume your routine shortly afterwards. Depending on the procedure, temporary redness, warmth, swelling, tenderness, dryness, flaking, tightness, sensitivity, bruising or darkening of pigmentation may occur. Your expected recovery period will be discussed before treatment."
    },
    {
      question: "Which anti ageing treatment is right for me?",
      answer: "The appropriate treatment depends on whether your primary concern involves dryness, texture, pigmentation, reduced firmness, facial definition or another factor. Your skin should be assessed before a recommendation is made, as not every person needs the same procedure or combination."
    },
    {
      question: "Can different treatments be combined?",
      answer: "Suitable treatments may sometimes be combined as part of a planned programme. However, combining multiple procedures without a clear clinical reason may irritate the skin and will not necessarily improve the result. The timing and compatibility of each treatment should be considered carefully."
    },
    {
      question: "Are anti ageing treatments safe?",
      answer: "Non surgical anti ageing procedures may be performed safely when the client is properly assessed and suitable products, equipment and settings are used by a trained practitioner. Possible risks vary by treatment and may include persistent irritation, burns, blistering, allergic reactions, pigmentation changes, infection, scarring, prolonged swelling, uneven results or eye injury when appropriate protection is not used."
    },
    {
      question: "Who may need treatment postponed or medical clearance?",
      answer: "Treatment may need to be changed, postponed or medically cleared if you are pregnant or breastfeeding, have an active infection, rash, wound, sunburn, impaired healing, uncontrolled diabetes, abnormal scarring, reduced skin sensation, certain implants or a significant medical condition. Photosensitising medication, prescription acne medication, recent injectables, laser treatment, chemical peels or an unexplained skin lesion may also affect suitability."
    },
    {
      question: "Will anti ageing treatment change how my face looks?",
      answer: "The aim is to improve selected concerns while preserving your natural features. These treatments cannot stop ageing or guarantee a permanently younger appearance. A thoughtful care plan should help you look refreshed and well cared for without creating an artificial or unfamiliar result."
    }],
  },
  "breast-filler": {
    slug: "breast-filler",
    tagline: "Personalised fullness and contour enhancement without surgery",
    overview: "Injectable breast enhancement is a medical aesthetic procedure that uses a selected filler to add limited volume or refine specific areas of the breasts without implants or fat-transfer surgery. Depending on your anatomy and medical suitability, it may be considered for subtle fullness, mild asymmetry or selected contour irregularities. It does not provide the lifting or enlargement possible with surgery. Because breast injections carry serious risks and may interfere with future breast screening, a detailed medical assessment, full product disclosure and informed consent are essential before treatment.",
    howItWorks: "Following a medical and breast assessment, the proposed treatment areas are photographed, measured and carefully marked. The exact filler, its regulatory status, expected duration, possible risks and available methods of managing complications should be explained before treatment. The skin is cleansed, and local anaesthesia or another comfort measure may be used. A qualified medical professional then places controlled amounts of filler into selected areas using medically appropriate injection equipment. Treatment may be staged to monitor healing, symmetry, tissue response and how the product settles before any additional filler is considered.",
    benefits: ["May provide a limited increase in breast fullness",
    "May improve mild differences in breast size",
    "Can restore the appearance of some upper-breast fullness",
    "May refine selected contour depressions",
    "Can create a subtly fuller-looking outline",
    "May improve balance between the breasts",
    "Offers a non surgical option for carefully selected clients",
    "Allows treatment to be planned in controlled stages",
    "Focuses on subtle enhancement rather than major enlargement"],
    idealFor: ["Mild differences in breast size",
    "Limited loss of breast fullness",
    "A flatter-looking upper breast",
    "Selected contour depressions or irregularities",
    "Subtle cleavage enhancement",
    "Modest improvement in overall breast balance",
    "Clients seeking a small and carefully planned change",
    "Clients with realistic expectations about non surgical enhancement",
    "Clients medically cleared for treatment with the proposed filler"],
    whatToExpect: "Your consultation should include a review of your breast health, medical history, medication, allergies, previous procedures, breast imaging and personal or family history of breast disease. The breasts may be examined, photographed, measured and marked before treatment. During injection, you may experience stinging, pressure, tightness, fullness or discomfort. The area is assessed afterwards for symmetry, circulation, swelling, bleeding, sensation and immediate reactions. Some fullness may be visible immediately, although swelling can temporarily distort the result. Tenderness, bruising, firmness, temporary asymmetry, altered sensation or small irregularities may occur while the area settles.",
    aftercare: "Keep the injection sites clean and dry as instructed and wear the recommended supportive garment. Do not rub, press or aggressively massage the breasts unless specifically advised. Follow all sleeping and positioning instructions, avoid strenuous exercise and excessive heat for the period directed and do not apply unapproved products to the injection sites. Attend every scheduled review and retain the name, manufacturer, batch information and treatment date of the filler used. Contact Melt Elite Aesthetics immediately for increasing pain, heat, redness, discharge, unusual firmness or changes in skin colour, temperature or sensation. Seek emergency care for chest pain, difficulty breathing, fainting, confusion, sudden weakness or another severe reaction.",
    duration: "Procedure time depends on the product selected, amount administered, treatment areas and whether the enhancement is completed in stages. Consultation, preparation, monitoring and recovery requirements will be explained before treatment.",
    sessions: "Some clients may receive treatment during one appointment, while others may require a staged approach. Additional filler should only be considered after healing, symmetry, product settling and tissue response have been properly reviewed. More filler does not automatically provide a safer or more natural result.",
    faqs: [{
      question: "When may I notice results?",
      answer: "Some fullness may be visible immediately, but swelling can temporarily affect the appearance of the breasts and should not be mistaken for the final result. The outcome becomes clearer as swelling settles and the product integrates with the surrounding tissue. A particular cup size, measurement or amount of cleavage cannot be guaranteed."
    },
    {
      question: "Is injectable breast enhancement a breast lift?",
      answer: "No. Filler may create the appearance of additional fullness, but it cannot remove excess skin, reposition the nipples, correct significant sagging or provide the result of a surgical breast lift. A plastic-surgery consultation may be more appropriate when sagging or nipple position is the primary concern."
    },
    {
      question: "How long may the results last?",
      answer: "Duration depends on the exact product, amount administered, placement, individual metabolism, weight changes, pregnancy, breastfeeding and natural changes in breast tissue. A reliable timeframe cannot be given until the proposed filler has been identified and assessed."
    },
    {
      question: "Can breast filler be removed?",
      answer: "That depends entirely on the injected material. Some fillers may have a method of partial or attempted reversal, while others can be difficult or impossible to remove completely. Correction may require additional injections, imaging, drainage, surgery or treatment for infection and inflammation. Reversal may not correct tissue damage, scarring or migrated product."
    },
    {
      question: "Does injectable breast enhancement hurt?",
      answer: "You may experience stinging, pressure, tightness or fullness during treatment, followed by temporary tenderness, swelling or soreness. Severe or worsening pain, particularly when accompanied by skin-colour or temperature changes, requires immediate medical attention."
    },
    {
      question: "Is there downtime?",
      answer: "Some interruption to your normal routine may be required. Temporary swelling, bruising, tenderness, tightness, firmness, altered sensation, sleeping discomfort, small lumps or unevenness may occur. Recovery depends on the product, amount injected, placement and your individual response."
    },
    {
      question: "Will breast filler affect future breast screening?",
      answer: "It may. Breast filler can create lumps, shadows or other changes during mammograms, ultrasounds, MRI scans and physical examinations. Always tell your doctor and breast-imaging provider that filler is present and provide the product name, treatment date and injected areas."
    },
    {
      question: "What should I know about the product being injected?",
      answer: "Before treatment, you should receive the exact product name, active material, manufacturer, source, batch information, expiration date, regulatory status, intended medical use, expected duration, known risks and available removal or management options. You should also be told whether breast enhancement is an approved or off-label use. Do not proceed when the substance is described only by a vague term such as body filler, modelling gel or biopolymer."
    },
    {
      question: "Can injectable silicone or needle-free devices be used?",
      answer: "Free liquid silicone should not be injected for cosmetic breast enhancement because it can migrate and cause severe or permanent complications. High-pressure needle-free devices should also not be used because they may not provide adequate control over the amount, depth and location of the product."
    },
    {
      question: "Is injectable breast enhancement safe?",
      answer: "Proper assessment, sterile equipment, a verified product and an appropriately qualified medical professional may reduce risk, but cannot make the procedure risk-free. Complications may include infection, bleeding, inflammatory reactions, hard nodules, migration, asymmetry, altered sensation, tissue damage, blocked blood vessels, embolism, lung complications, interference with breast imaging, permanent deformity, serious injury or death. Certain problems may emerge months or years later."
    },
    {
      question: "Who may not be suitable?",
      answer: "Treatment may be unsuitable if you are pregnant, breastfeeding or attempting pregnancy; have an unexplained lump, nipple discharge, abnormal imaging, active breast disease, infection, bleeding disorder, uncontrolled diabetes, impaired healing, significant sagging or a serious underlying condition. Previous injections involving an unknown filler, silicone or biopolymer also require careful investigation. Medical clearance, imaging or referral to a breast specialist or plastic surgeon may be necessary."
    }],
  },
  "muscle-toning": {
    slug: "muscle-toning",
    tagline: "Strengthen the look of selected muscles and create firmer body definition",
    overview: "Muscle toning is a non surgical body contouring treatment that uses controlled electrical or electromagnetic stimulation to produce repeated contractions within selected muscle groups. Depending on the equipment available and the area being treated, Melt Elite Aesthetics may use Emsculpt or a similar body sculpting system. Treatment is intended to support muscle conditioning, visible firmness and body definition. It does not replace strength training, regular movement, balanced nutrition or medical rehabilitation.",
    howItWorks: "Applicators are positioned over the selected muscle group and secured where necessary. The device delivers controlled electrical impulses or an electromagnetic field that activates the nerves responsible for muscle movement. This produces repeated involuntary contractions without requiring you to perform each movement consciously. Treatment begins at a manageable intensity and may be increased gradually according to your comfort, muscle response and the protocol for the selected equipment. Muscle stimulation may be used independently or combined with separate treatments for fat reduction, skin firmness or temporary fluid retention when appropriate.",
    benefits: ["May improve the appearance of muscle tone",
    "Supports firmer looking body contours",
    "May create greater definition in selected areas",
    "Encourages stronger engagement of targeted muscles",
    "May improve the appearance of the abdomen or buttocks",
    "Can support muscle reconditioning after reduced activity where appropriate",
    "Complements regular exercise and an active lifestyle",
    "May support visible tone following weight changes",
    "Can form part of a wider body contouring programme"],
    idealFor: ["Limited abdominal definition",
    "A soft or poorly conditioned appearance",
    "Reduced muscle tone following weight loss",
    "Difficulty engaging selected muscles during exercise",
    "Changes in abdominal tone following pregnancy",
    "Reduced buttock firmness",
    "Limited definition in the thighs",
    "Muscle deconditioning following a period of inactivity",
    "Maintaining visible tone alongside regular exercise",
    "Clients seeking greater firmness in selected muscle groups",
    "Suitable areas of the abdomen, buttocks, thighs, calves or upper arms"],
    whatToExpect: "Your appointment begins with an assessment of the targeted muscle group, existing tone, surrounding fat, skin firmness, exercise habits, previous injuries, operations and relevant health conditions. The applicators are positioned to produce a balanced contraction, and the session usually begins at a lower intensity. You may experience strong contractions, tightening, rhythmic pulsing, pressure, tingling, tapping, vibration or temporary cramping. The sensation can feel unusual and intense but should remain manageable. Mild soreness or fatigue may occur afterwards, similar to the feeling following a demanding workout. Visible changes generally develop gradually rather than immediately.",
    aftercare: "Maintain normal hydration unless medically restricted and continue gentle movement after treatment. Allow the targeted muscles adequate time to recover and avoid immediately overtraining an area that feels sore or fatigued. You may resume your regular exercise routine when comfortable. Continue balanced nutrition and appropriate physical activity to support and maintain visible muscle tone. Avoid rubbing or irritating sensitive skin and follow any instructions provided for the equipment used. Contact Melt Elite Aesthetics if you experience severe pain, significant weakness, persistent cramping, blistering, unusual swelling or another concerning reaction.",
    duration: "Appointment length varies according to the equipment used, the muscle group being treated, the number of areas selected and the intensity of the session. Your expected treatment time will be confirmed during consultation.",
    sessions: "Muscle toning is commonly planned as a short, carefully spaced series rather than a single appointment. The number of sessions depends on the device, treatment area, starting muscle condition, intensity, response and desired level of definition. Muscles require time to recover and adapt, so more frequent treatment is not automatically more effective. Maintenance sessions may be recommended where appropriate.",
    faqs: [{
      question: "When may I notice a difference?",
      answer: "The area may temporarily feel tighter immediately after treatment because the muscles have contracted repeatedly. Visible improvements may develop more gradually as the muscles respond and recover between sessions. Results depend on your starting muscle condition, surrounding fat, skin firmness, treatment intensity, completed sessions, exercise habits, nutrition and individual response."
    },
    {
      question: "How long may the results last?",
      answer: "Visible improvements may be easier to maintain with regular strength training, consistent physical activity, balanced nutrition, stable body weight, adequate rest and suitable maintenance treatments. Without continued activity, muscles can gradually lose conditioning. Treatment cannot permanently prevent future loss of tone, weight gain, pregnancy related changes or natural ageing."
    },
    {
      question: "Does muscle toning hurt?",
      answer: "The contractions may feel intense, tight or demanding, but they should remain manageable. Some clients experience temporary cramping or mild muscle soreness afterwards. The intensity should be adjusted to your tolerance, and stronger settings should not be used simply to create the impression of a more effective treatment."
    },
    {
      question: "Is there downtime?",
      answer: "Most clients can return to their normal routine after treatment. Temporary soreness, localised fatigue, mild redness, tenderness, tingling, cramping, tightness, skin sensitivity or temporary weakness may occur. Severe pain, significant weakness or worsening symptoms should be reported promptly."
    },
    {
      question: "Is muscle toning the same as exercise?",
      answer: "No. The device can produce repeated contractions within a selected muscle group, but it does not train cardiovascular fitness, coordination, balance, mobility, bone strength, endurance or full body functional movement. Muscle stimulation works best as a body contouring aid alongside regular exercise rather than as a replacement for physical activity."
    },
    {
      question: "Does muscle toning burn fat?",
      answer: "That depends on the exact equipment and treatment settings. Some electromagnetic systems are designed to affect both muscle and fat, while others primarily stimulate muscle contractions. If a significant layer of fat covers the targeted muscle, separate fat reduction treatment may be considered. Muscle toning should not be presented as effortless weight loss or a treatment for obesity."
    },
    {
      question: "Can muscle toning be combined with other treatments?",
      answer: "Yes, when each treatment has a clear purpose and the combination is considered suitable. Muscle stimulation may address the underlying muscle, while cavitation or another method may target selected fat. Radiofrequency may address reduced skin firmness, and lymphatic drainage may assist with temporary fluid retention. Combining multiple treatments does not automatically produce a better result."
    },
    {
      question: "Is muscle toning safe?",
      answer: "Muscle stimulation may be performed safely when the client is properly screened, suitable equipment is used and the applicators are positioned according to the manufacturer’s instructions. Possible reactions include muscle pain, cramping, redness, swelling, bruising, skin irritation, altered sensation, burns with certain electrical devices, aggravation of an existing injury or interference with implanted electronic devices."
    },
    {
      question: "Who may need treatment postponed or medical clearance?",
      answer: "Treatment may need to be postponed, changed or medically cleared if you are pregnant, recently gave birth or are breastfeeding; have a pacemaker, defibrillator, copper intrauterine device or another implanted electronic or metal device; or have epilepsy, heart disease, a blood clot, hernia, severe abdominal separation, recent surgery, reduced sensation, an active infection, an unresolved injury, uncontrolled diabetes, kidney disease, cancer or a significant muscle, nerve or circulatory condition. Suitability must be assessed using the guidance for the exact device."
    }],
  },
  "butt-filler": {
    slug: "butt-filler",
    tagline: "Subtle, carefully planned volume and shape for the buttocks",
    overview: "Injectable buttock enhancement is a medical aesthetic procedure that uses a selected filler or collagen-stimulating product to add limited volume or refine the shape of the buttocks without implants or fat-transfer surgery. Depending on your anatomy and medical suitability, it may be considered for mild hollowing at the sides of the hips, limited loss of fullness, small contour irregularities or mild differences between the two sides. It does not provide the size increase or lift possible with surgery. Because buttock injections carry serious risks, a detailed medical assessment, full product disclosure and informed consent are essential before treatment.",
    howItWorks: "Following a medical and body assessment, the proposed treatment areas are photographed, measured and carefully marked. The exact product, its regulatory status, how it works, expected duration, possible risks and available methods of managing complications should be explained before treatment. Some products add volume directly, while collagen-stimulating products are intended to build gradual fullness over a series of appointments. The skin is cleansed, and local anaesthesia or another comfort measure may be used. A qualified medical professional then places controlled amounts of product into selected areas using medically appropriate injection equipment. Treatment is often staged so that healing, symmetry and tissue response can be reviewed before more product is considered.",
    benefits: ["May provide a limited increase in buttock fullness",
    "May soften hollowing at the sides of the hips",
    "Can refine selected contour depressions or irregularities",
    "May improve mild differences between the two sides",
    "Can create a smoother, more rounded-looking outline",
    "Offers a non surgical option for carefully selected clients",
    "Allows treatment to be planned in controlled stages",
    "Focuses on subtle enhancement rather than major enlargement"],
    idealFor: ["Mild hollowing at the sides of the hips",
    "Limited loss of buttock fullness",
    "A flatter-looking upper buttock",
    "Small contour depressions or irregularities",
    "Mild differences between the two sides",
    "Clients seeking a small and carefully planned change",
    "Clients with realistic expectations about non surgical enhancement",
    "Clients medically cleared for treatment with the proposed product"],
    whatToExpect: "Your consultation should include a review of your medical history, medication, allergies, previous procedures and any earlier injections in the area, including any product whose name you do not know. The area may be examined, photographed, measured and marked before treatment. During injection, you may experience stinging, pressure, tightness or fullness. The area is assessed afterwards for symmetry, circulation, swelling, bleeding and immediate reactions. Some fullness may be visible immediately, although swelling can temporarily distort the result, and collagen-stimulating products develop gradually over the following weeks. Tenderness, bruising, firmness, temporary asymmetry or small irregularities may occur while the area settles.",
    aftercare: "Keep the injection sites clean and dry as instructed. Follow any sitting, sleeping and positioning instructions, avoid strenuous exercise, tight pressure on the area and excessive heat for the period directed, and do not rub or massage the area unless specifically advised. Attend every scheduled review and keep a record of the name, manufacturer, batch information and treatment date of the product used. Contact Melt Elite Aesthetics immediately for increasing pain, heat, redness, discharge, unusual firmness or changes in skin colour, temperature or sensation. Seek emergency care for chest pain, difficulty breathing, fainting, confusion, sudden weakness or another severe reaction.",
    duration: "Procedure time depends on the product selected, the amount administered, the size of the area being treated and whether the enhancement is completed in stages. Consultation, preparation, monitoring and recovery requirements will be explained before treatment.",
    sessions: "Some clients may receive treatment during one appointment, while others, particularly those receiving a collagen-stimulating product, require a planned series spaced several weeks apart. Additional product should only be considered after healing, symmetry and tissue response have been properly reviewed. More product does not automatically provide a safer or more natural result.",
    faqs: [{
      question: "When may I notice results?",
      answer: "Some fullness may be visible immediately, but swelling can temporarily affect the appearance of the area and should not be mistaken for the final result. Collagen-stimulating products work gradually, so the outcome becomes clearer over the following weeks and months. A particular size, measurement or shape cannot be guaranteed."
    },
    {
      question: "Is this the same as a Brazilian butt lift?",
      answer: "No. A Brazilian butt lift is a surgical procedure that moves your own fat from one part of the body to the buttocks. Injectable enhancement uses a manufactured product, adds a much smaller amount of volume and cannot lift sagging skin. A plastic-surgery consultation may be more appropriate when significant enlargement or lifting is the main goal."
    },
    {
      question: "How long may the results last?",
      answer: "Duration depends on the exact product, amount administered, placement, activity level, weight changes and individual response. A reliable timeframe cannot be given until the proposed product has been identified and assessed."
    },
    {
      question: "Can the product be removed?",
      answer: "That depends entirely on the injected material. Some products may have a method of partial or attempted reversal, while others can be difficult or impossible to remove completely. Correction may require additional treatment, imaging, drainage or surgery, and may not correct tissue damage, scarring or migrated product."
    },
    {
      question: "Is there downtime?",
      answer: "Some interruption to your normal routine may be required. Temporary swelling, bruising, tenderness, firmness, discomfort when sitting, small lumps or unevenness may occur. Recovery depends on the product, amount injected, placement and your individual response."
    },
    {
      question: "What should I know about the product being injected?",
      answer: "Before treatment, you should receive the exact product name, active material, manufacturer, batch information, expiration date, regulatory status, intended medical use, expected duration, known risks and available removal or management options. You should also be told whether buttock enhancement is an approved or off-label use. Do not proceed when the substance is described only by a vague term such as body filler, butt shots, modelling gel or biopolymer."
    },
    {
      question: "Can injectable silicone be used?",
      answer: "No. Free liquid silicone and other unidentified substances should never be injected into the buttocks. They can travel through the body and cause severe infection, hard lumps, disfigurement, blood-vessel blockage, lung complications and death. Treatment offered in a home, hotel or other non-medical setting should be avoided."
    },
    {
      question: "Is buttock enhancement safe?",
      answer: "Proper assessment, sterile equipment, a verified product and an appropriately qualified medical professional may reduce risk, but cannot make the procedure risk-free. Complications may include infection, bleeding, inflammatory reactions, hard nodules, migration, asymmetry, tissue damage, blocked blood vessels, embolism, lung complications, permanent deformity, serious injury or death. Certain problems may emerge months or years later."
    },
    {
      question: "Who may not be suitable?",
      answer: "Treatment may be unsuitable if you are pregnant, breastfeeding or attempting pregnancy; have an active infection, bleeding disorder, uncontrolled diabetes, impaired healing, autoimmune condition or another serious medical condition; or have had previous injections involving an unknown product, silicone or biopolymer in the area. Medical clearance, imaging or referral to a specialist may be necessary."
    }],
  },
  "cavitation": {
    slug: "cavitation",
    tagline: "Non surgical ultrasound treatment for small areas of stubborn fat",
    overview: "Ultrasonic cavitation is a non surgical body-contouring treatment that uses low-frequency ultrasound to target small pockets of localised fat. It may be recommended for areas such as the abdomen, waist, love handles, thighs or upper arms when fat remains despite a stable weight. Cavitation is intended to refine contours rather than produce major weight loss, and results build gradually over a series of sessions. A consultation is required to confirm that cavitation is suitable for you and what level of change would be realistic.",
    howItWorks: "A handheld applicator delivers low-frequency ultrasound energy into the fatty layer beneath the skin. This energy is intended to create pressure changes within selected fat cells, which may disrupt them so their contents can be gradually processed and removed by the body. A conducting gel is applied to the skin so the energy passes through evenly, and the applicator is moved continuously across the marked area. Cavitation may be combined with radiofrequency to address skin firmness or with lymphatic drainage to support fluid movement, when those combinations are considered suitable.",
    benefits: ["May reduce the appearance of small pockets of resistant fat",
    "Refines the contour of selected areas",
    "Non surgical, with no needles or incisions",
    "Little or no interruption to normal activities for most clients",
    "May improve definition around the waist and abdomen",
    "Can be combined with skin tightening or lymphatic drainage",
    "Can complement a wider body-contouring programme"],
    idealFor: ["Lower or upper abdominal fullness",
    "Fat around the waist and love handles",
    "Inner or outer thigh fullness",
    "Upper arm fullness",
    "Small pockets of back or bra-line fullness",
    "Localised fat remaining after weight loss",
    "Clients at or near a stable weight",
    "Clients seeking gradual, non surgical contour refinement"],
    whatToExpect: "Your area is assessed, measured and photographed before treatment. Gel is applied and the applicator is moved slowly across the skin. You may feel warmth, light pressure or vibration, and many clients hear a high-pitched ringing or buzzing sound in the ears while the device is working, which stops when treatment ends. The treatment should not be painful; tell your practitioner straight away about burning, sharp pain or discomfort. Afterwards the area may be slightly red or warm for a short time. Changes usually develop gradually over the course of your sessions rather than immediately.",
    aftercare: "Maintain normal hydration unless medically restricted, resume light movement and walking, and avoid alcohol and heavy meals immediately after treatment as directed. Avoid excessive heat on the treated area for the period advised. Continue balanced eating and regular physical activity to help maintain your results. Contact Melt Elite Aesthetics if you develop blistering, persistent pain, unusual bruising, worsening swelling or another unexpected reaction. The instructions provided by your practitioner should always take priority.",
    duration: "Appointment length varies according to the size and number of areas being treated and whether cavitation is combined with another suitable technique. Your expected treatment time will be confirmed during consultation.",
    sessions: "Cavitation is usually recommended as a series of sessions spaced several days or more apart, so the body has time to respond between treatments. The number of sessions depends on the area, the amount of fat, skin firmness and your goals. Progress should be reviewed during the course, and additional sessions should be based on reassessment rather than a fixed package alone.",
    faqs: [{
      question: "When may I notice a difference?",
      answer: "Changes generally develop gradually across a course of sessions rather than after a single appointment. Timing may be influenced by the area treated, the amount of fat, skin firmness, weight stability, hydration and lifestyle."
    },
    {
      question: "Does cavitation hurt?",
      answer: "Most clients describe warmth, light pressure or vibration rather than pain. A ringing sound in the ears during treatment is common and temporary. Tell your practitioner immediately if you feel burning, sharp pain or anything unusual."
    },
    {
      question: "Is there downtime?",
      answer: "Most clients return to normal activities straight away. Temporary redness, warmth, mild tenderness or tingling may occur in the treated area."
    },
    {
      question: "Is cavitation a weight-loss treatment?",
      answer: "No. Cavitation is intended to refine selected areas of localised fat rather than treat general weight gain or produce major weight loss. It does not replace exercise, balanced nutrition or medically supervised weight management."
    },
    {
      question: "How long may the results last?",
      answer: "Results may be maintained for an extended period, but remaining fat cells can still enlarge if body weight increases. Stable weight, balanced nutrition, regular physical activity and suitable maintenance treatments may help preserve the outcome."
    },
    {
      question: "Can cavitation be combined with other treatments?",
      answer: "Yes, when each treatment has a clear purpose and the combination is considered suitable. Radiofrequency may address reduced skin firmness, lymphatic drainage may assist with temporary fluid retention, and muscle toning may address the underlying muscle. Combining treatments does not automatically produce a better result."
    },
    {
      question: "Is cavitation safe?",
      answer: "Cavitation may be performed safely when the client is properly screened, suitable equipment is used and the practitioner is appropriately trained. Possible reactions include redness, warmth, tenderness, bruising, temporary tingling, skin irritation and, rarely, burns. The risks of the specific device should be explained before consent."
    },
    {
      question: "Who may need treatment postponed or medical clearance?",
      answer: "Treatment may need to be postponed or medically cleared if you are pregnant or breastfeeding; have a pacemaker, metal implant or implanted electronic device in or near the area; or have liver or kidney disease, high cholesterol under treatment, a bleeding disorder, an active infection, an unexplained lump, a hernia, recent surgery, cancer, reduced sensation or another condition that could affect treatment or recovery."
    }],
  },
  "lymphatic-drainage": {
    slug: "lymphatic-drainage",
    tagline: "Gentle support for fluid movement, swelling and recovery",
    overview: "Lymphatic drainage is a gentle treatment intended to encourage lymph fluid through the body’s natural drainage pathways. Depending on the cause of your concern and your medical suitability, it may help reduce temporary puffiness, ease feelings of heaviness and support selected recovery or body-contouring programmes. Treatment may be performed manually, using controlled mechanical compression or through a planned combination of techniques. Unexplained, sudden or one-sided swelling should be medically assessed before treatment.",
    howItWorks: "Manual lymphatic drainage uses light, slow and rhythmic movements applied in specific directions across the skin. These movements are intended to encourage lymph fluid towards pathways where it may drain more effectively. Mechanical treatment may use a compression garment that gently inflates and releases in a controlled sequence. The appropriate method, pressure and treatment direction are selected according to the area, cause of swelling, medical history and condition of the lymphatic system. This treatment differs from deep-tissue massage and should not require aggressive pressure.",
    benefits: ["May reduce the appearance of temporary puffiness",
    "Encourages the movement of excess fluid",
    "May ease feelings of heaviness or tightness",
    "Supports comfort in areas affected by temporary swelling",
    "May assist selected post-treatment recovery plans",
    "Can support body-contouring aftercare when appropriate",
    "May create a temporarily smoother appearance",
    "Can provide a gentle and relaxing treatment experience",
    "May complement medically guided compression and movement"],
    idealFor: ["Temporary puffiness or fluid retention",
    "Feelings of heaviness in suitable areas",
    "Temporary swelling following an approved aesthetic treatment",
    "Medically cleared post-surgical recovery",
    "Clients requiring gentle rather than deep massage",
    "Fluid-related fullness around the abdomen or waist",
    "Suitable swelling affecting the arms or legs",
    "Facial or neck puffiness",
    "Clients receiving a structured lymphatic-care plan",
    "Suitable areas of the back, hips or thighs"],
    whatToExpect: "Your appointment begins with an assessment of the swelling, when it started, recent procedures, medication and relevant heart, kidney, circulatory or lymphatic conditions. For manual drainage, you will usually lie down or remain slightly elevated while the practitioner applies light, rhythmic movements to the skin. For mechanical treatment, a compression garment may be fitted around the selected area and adjusted to an appropriate pressure. You may feel gentle movement, light pressure or relaxation. Treatment should not feel aggressively deep or sharply painful. Tell your practitioner immediately if you experience pain, numbness, dizziness, nausea, difficulty breathing or another unexpected symptom.",
    aftercare: "Maintain your normal hydration unless a healthcare provider has restricted your fluid intake. Continue gentle movement, such as comfortable walking, when appropriate, and avoid unusually strenuous exercise if you feel tired or light-headed. Keep the skin clean, use a suitable moisturiser and wear compression garments only when prescribed or recommended. Do not perform aggressive massage over the treated area. Follow your surgeon’s instructions when drainage forms part of post-surgical care. Seek urgent medical attention for chest pain, difficulty breathing, fainting or sudden one-sided swelling.",
    duration: "Appointment length varies according to the method used, number and size of the areas treated, medical considerations and whether the session forms part of post-surgical care. Your expected treatment time will be confirmed following assessment.",
    sessions: "Some clients may receive lymphatic drainage as an occasional wellness treatment, while others may require a structured programme based on surgery, diagnosed lymphedema or another medical concern. The recommended number and frequency of sessions depend on the cause and amount of swelling, treatment area, medical guidance, stage of recovery and response. More frequent treatment is not automatically more effective.",
    faqs: [{
      question: "When may I notice a difference?",
      answer: "Some clients may notice a temporary reduction in puffiness, heaviness or tightness following treatment, while others experience a more subtle response. The amount and duration of improvement depend on the cause of the swelling, general health, recent procedures, activity level, treatment method and individual response."
    },
    {
      question: "How long may the effects last?",
      answer: "When the concern involves temporary fluid retention, the visible improvement may also be temporary. Activity, hormonal changes, sodium intake, heat, travel, surgery, compression use and underlying medical conditions may influence how long the effect remains noticeable."
    },
    {
      question: "Does lymphatic drainage remove fat?",
      answer: "No. Lymphatic drainage does not melt fat, permanently remove cellulite or produce true weight loss. Any temporary reduction in measurements or body weight is more likely to reflect changes in fluid and swelling rather than the removal of body fat."
    },
    {
      question: "Does lymphatic drainage hurt?",
      answer: "Manual lymphatic drainage should generally feel gentle and rhythmic. Mechanical compression may feel firm as the garment inflates, but it should not cause sharp pain, numbness or difficulty breathing. Tender post-surgical areas require adjusted pressure and appropriate medical guidance."
    },
    {
      question: "Is there downtime?",
      answer: "Most suitable clients can return to their regular activities after treatment. Temporary increased urination, mild tiredness, light-headedness, tenderness, skin redness or changes in the sensation of pressure may occur. Severe pain, significant bruising or worsening swelling should be reported."
    },
    {
      question: "Can lymphatic drainage be performed after surgery?",
      answer: "It may be included in selected recovery plans, but treatment should begin only after the surgeon or responsible medical provider confirms that it is appropriate. The timing, pressure and technique must reflect the operation, stage of healing, condition of incisions and the surgeon’s instructions."
    },
    {
      question: "Can lymphatic drainage be performed after an aesthetic treatment?",
      answer: "It may be suitable after certain aesthetic or body-contouring procedures when recommended by the treating practitioner. Suitability depends on the procedure, treatment area, timing, skin condition and cause of the swelling. It should not be performed over suspected infection or used to conceal signs of a complication."
    },
    {
      question: "Is lymphatic drainage safe?",
      answer: "Lymphatic drainage may be performed safely when the client is properly assessed and an appropriate technique and pressure are used. Possible adverse effects include skin irritation, tenderness, bruising, dizziness, numbness, worsening swelling, irritation of healing tissue and delayed recognition of an underlying medical condition."
    },
    {
      question: "Who may need treatment postponed or medical clearance?",
      answer: "Treatment may need to be postponed, adjusted or medically cleared if you have heart failure, kidney disease, an active infection, fever, suspected blood clot, sudden or one-sided swelling, uncontrolled high blood pressure, an open wound, severe circulatory disease, active cancer or diagnosed lymphedema. Recent surgery, lymph-node removal, pregnancy, restricted fluid intake, chest pain or difficulty breathing must also be disclosed."
    }],
  },
  "slimming-injections": {
    slug: "slimming-injections",
    tagline: "Medically supervised GLP-1 weight-management support",
    overview: "Slimming injections at Melt Elite Aesthetics refer to GLP-1 based weight-management medicines, such as semaglutide or tirzepatide. These are prescription medicines that act on appetite and fullness signals and can support weight loss as part of a plan that includes nutrition, movement and regular review. They are not suitable for everyone, they are not a quick fix, and they must be prescribed and monitored by an appropriately licensed medical professional. Every client starts with a consultation, a health and medication review and a signed consent form.",
    howItWorks: "GLP-1 medicines copy a hormone the body releases after eating. They can slow how quickly the stomach empties, increase the feeling of fullness and reduce appetite and cravings. Tirzepatide also acts on a second hormone pathway (GIP). Treatment usually starts at a low dose given as a small injection under the skin once a week, then increases gradually only if it is well tolerated. Your weight, side effects and wellbeing are reviewed along the way.",
    benefits: ["Can reduce appetite and persistent cravings",
    "Can help you feel full sooner and for longer",
    "Can support weight loss when combined with nutrition and lifestyle changes",
    "Weekly dosing with regular check-ins",
    "Can be paired with body-contouring treatments as part of a wider plan"],
    idealFor: ["Adults who meet the medical criteria for weight-management medicine, as assessed by a licensed prescriber",
    "Clients who have struggled to lose weight with diet and exercise alone",
    "Clients willing to attend follow-ups and report side effects",
    "Clients ready to pair treatment with eating and activity changes"],
    whatToExpect: "Your first visit covers your goals, health history, current medicines, and measurements such as weight and waist. Blood tests or a doctor's clearance may be requested. If treatment is appropriate, you will be told the medicine name, how to use and store it, expected benefits, common and serious side effects, and what to do if something goes wrong. Common side effects include nausea, reduced appetite, constipation, diarrhoea, indigestion and tiredness, especially when the dose increases.",
    aftercare: "Use the medicine only as prescribed and never change the dose or share it. Store it as instructed. Eat smaller meals, drink enough water and prioritise protein. Attend every review. Seek urgent medical help for severe or persistent stomach pain (which can spread to the back), persistent vomiting, signs of dehydration, yellowing of the skin or eyes, a lump or swelling in the neck, difficulty swallowing, or signs of an allergic reaction.",
    duration: "The first consultation takes longer than follow-ups. Weekly injections take a few minutes. Your schedule is confirmed at consultation.",
    sessions: "This is an ongoing programme, usually several months, with dose changes and reviews. Weight may return if treatment stops without lasting lifestyle changes, so a plan for stopping is discussed too.",
    faqs: [{
      question: "Who should not use GLP-1 medicines?",
      answer: "They are not suitable if you are pregnant, trying to conceive or breastfeeding, are under 18, have a personal or family history of medullary thyroid cancer or MEN2, or have had pancreatitis. Extra caution or medical clearance is needed for gallbladder disease, kidney problems, diabetic eye disease, a history of eating disorders, and if you take insulin or other diabetes medicines. GLP-1 medicines can also affect how well the contraceptive pill is absorbed with some products."
    },
    {
      question: "How much weight will I lose?",
      answer: "Results vary from person to person and cannot be promised. They depend on the medicine, the dose you reach, your starting point, your health and the changes you make to eating and activity."
    },
    {
      question: "Can I buy these injections online instead?",
      answer: "We advise against it. Unregulated or 'research' products may contain the wrong ingredient, strength or contaminants. GLP-1 medicines should come through a legitimate prescribing and pharmacy pathway."
    },
    {
      question: "Do I need to tell my doctor?",
      answer: "Yes, please tell your doctor and any surgeon or anaesthetist that you are using a GLP-1 medicine, especially before a procedure that needs sedation, as these medicines slow stomach emptying."
    }],
    disclaimer: "Prescription medicine. Information here is general and is not medical advice. Results vary and are not guaranteed. A consultation, health screening, licensed prescriber approval and signed consent form are required.",
  },
  "peptides": {
    slug: "peptides",
    tagline: "GHK-Cu, NAD+ and glutathione: consultation-led support for skin, energy and wellbeing",
    overview: "Our peptide and wellness options are GHK-Cu (a copper peptide), NAD+ (a coenzyme involved in cellular energy) and glutathione (an antioxidant). Each has a different purpose, so the use case matters: skin quality, energy and recovery, antioxidant support, or a supplemental role alongside a hormonal or weight-management plan. Peptides are short chains of amino acids that act as signalling molecules within the body. Depending on the product selected, peptide therapy can support medically supervised weight management, clinically identified hormone-related concerns or improvements in the condition and appearance of the skin. Because different peptides have different purposes, benefits and safety considerations, treatment must be recommended according to the exact product, your health history and your individual goals. Prescription or injectable peptide therapy requires assessment and supervision by an appropriately licensed medical professional.",
    howItWorks: "Different peptides interact with specific receptors and biological pathways within the body. Weight-management peptides can influence appetite, fullness, digestion and metabolic activity. Hormone-related peptides can stimulate or regulate selected hormonal pathways when there is an appropriate clinical reason for treatment. Skincare peptides can support collagen activity, hydration, repair and the visible condition of the skin. Treatment begins with a consultation in which the clinician reviews your concerns, medical history, medications, allergies and relevant test results. If peptide therapy is considered suitable, the exact product, dosage, administration method, schedule and monitoring requirements will be explained.",
    benefits: ["A product chosen for your specific use case rather than a one-size-fits-all approach",
    "Topical and in-clinic GHK-Cu options can support firmer, smoother-looking skin",
    "NAD+ and glutathione are offered as supplemental support for energy, recovery and antioxidant needs",
    "Can complement a weight-management, hormonal or skin plan when your clinician agrees it fits",
    "Health screening and review before and during treatment"],
    idealFor: ["Adults wanting skin-quality support alongside other skin treatments",
    "Clients looking for supplemental wellness support for energy or recovery",
    "Clients already on a weight-management or hormonal plan who want supplemental support, with their prescriber's agreement",
    "Clients willing to share their full health history, medicines and supplements",
    "Clients who want professional guidance instead of buying unverified products online"],
    whatToExpect: "Your first appointment includes a discussion about your health, concerns and desired outcome. The clinician can examine you, review existing laboratory results or request additional testing before recommending treatment. If peptide therapy is appropriate, you will be told the name of the product, its intended purpose, available evidence, expected benefits, limitations, alternatives and possible risks. Prescription peptides can be administered beneath the skin using a small needle, although the route and frequency depend on the selected medicine. Skincare peptides can instead be applied topically or included in a professional skincare programme. Temporary discomfort, redness, swelling, itching or bruising can occur around an injection site. Other effects depend on the particular peptide used.",
    aftercare: "Use prescription peptide medication only as directed and do not change the dose, frequency or injection schedule without medical approval. Follow the storage instructions supplied with the product, as certain peptide medicines require refrigeration and protection from light. Wash your hands before administration, use a new sterile needle where applicable, rotate approved injection sites and dispose of used sharps in a suitable container. Do not share medication or use a product prescribed for another person. Attend monitoring appointments and complete any requested laboratory testing. For topical skincare peptides, follow the recommended application instructions and use appropriate sun protection. Seek urgent medical assistance if you experience difficulty breathing, facial or throat swelling, fainting, severe abdominal pain, persistent vomiting, chest pain, a severe headache or another serious reaction.",
    duration: "The administration of an injection can be brief, but the initial medical consultation and follow-up appointments require additional time. Appointment length depends on the peptide being considered, the required health assessment, injection education and whether laboratory testing is needed. Topical peptide treatments vary according to the skincare procedure selected.",
    sessions: "There is no single peptide programme suitable for every client. Treatment frequency and duration depend on the exact product, treatment purpose, prescribed dosage, response, side effects and monitoring results. Weight-management and hormone-related peptide treatments can require ongoing medical supervision. Skincare peptides can be used through a planned professional treatment series or suitable homecare routine. Treatment should be adjusted or discontinued when it is ineffective, poorly tolerated or no longer medically appropriate.",
    options: [{
      name: "GHK-Cu (copper peptide)",
      summary: "A naturally occurring copper-binding peptide best known in skincare. Most of the research is on topical use; evidence for injected GHK-Cu is limited.",
      useCases: ["Skin quality, firmness and the look of fine lines", "Support after skin treatments such as micro-needling", "Hair and scalp care, after assessment"],
      note: "Not suitable during pregnancy or breastfeeding, or with copper sensitivity or Wilson's disease."
    },
    {
      name: "NAD+",
      summary: "A coenzyme every cell uses to make energy. Levels fall with age, and NAD+ is offered as a wellness support. Research on its benefits in healthy adults is still early.",
      useCases: ["Energy and general wellbeing support", "Recovery and healthy-ageing goals", "Supplemental support alongside nutrition and sleep"],
      note: "Can cause flushing, nausea, chest tightness or cramping if given too quickly. Needs extra review if you have heart, liver or kidney conditions."
    },
    {
      name: "Glutathione",
      summary: "An antioxidant made by the body from three amino acids. It is offered as antioxidant and wellness support. We do not offer it as a skin-lightening treatment.",
      useCases: ["Antioxidant and general wellness support", "Supplemental support during periods of stress or recovery", "Skin-health support as part of a wider plan"],
      note: "Not suitable during pregnancy or breastfeeding. Tell us about asthma, allergies and any medicines. Rare allergic reactions can occur."
    }],
    faqs: [{
      question: "What types of peptides are used in aesthetic and wellness care?",
      answer: "Peptides used in this field generally fall into three broad groups: prescription medicines for medically supervised weight management, products that influence selected hormone-related pathways and topical skincare peptides intended to support collagen, hydration or skin renewal. These products do not have the same purpose, level of evidence, method of administration or regulatory status."
    },
    {
      question: "Can peptides support weight loss?",
      answer: "Yes. Certain prescription peptide-based medicines can support weight loss by helping regulate appetite, increasing fullness, reducing food cravings and influencing digestion or metabolic pathways. They work best as part of a medically supervised plan that also addresses nutrition, activity, sleep and long-term weight maintenance."
    },
    {
      question: "How much weight can I lose with peptide therapy?",
      answer: "The amount of weight lost depends on the exact medication, dosage, treatment duration, starting weight, health conditions, nutrition, physical activity and individual response. Results cannot be guaranteed, and the treatment should be regularly reviewed to determine whether it remains effective and appropriate."
    },
    {
      question: "Can peptides support hormonal wellness?",
      answer: "Certain peptide medicines can influence hormone release or selected hormone-related pathways. When an appropriate deficiency, symptom or medical indication is identified, treatment can support areas such as energy, recovery, sexual wellness, appetite regulation or general physical wellbeing. The exact concern should be medically assessed rather than treated using a general claim of hormone balancing."
    },
    {
      question: "Can peptides improve muscle tone or recovery?",
      answer: "Selected peptides are promoted for recovery, physical performance and body-composition support. However, the strength of evidence varies considerably between products. Peptide therapy does not replace resistance training, sufficient protein, balanced nutrition, rest or proper diagnosis and treatment of an injury."
    },
    {
      question: "What can skincare peptides do?",
      answer: "Certain topical skincare peptides can support collagen and elastin activity, improve hydration and strengthen the skin’s visible condition. With consistent use, they can help soften fine lines and support firmer, smoother and more radiant-looking skin. Results depend on the peptide formulation, concentration, skincare routine and condition of the skin."
    },
    {
      question: "Are skincare peptides injected?",
      answer: "Not necessarily. Many peptides used specifically for cosmetic skincare are applied topically through professional products, facials or a suitable homecare routine. Prescription peptides used for weight management or certain medical concerns can be administered by injection. The method depends on the exact product and its intended purpose."
    },
    {
      question: "How long does peptide therapy take to work?",
      answer: "The timeline depends on the peptide and the intended outcome. Changes in appetite can occur earlier with certain weight-management medicines, while visible weight loss develops over time. Hormone-related outcomes depend on the condition being treated and the body’s response. Skincare improvements generally require consistent use over several weeks or months."
    },
    {
      question: "What side effects can peptide injections cause?",
      answer: "Possible effects include injection-site pain, redness, itching, swelling, bruising, headache, dizziness, nausea, digestive changes, fatigue, altered appetite, fluid retention, changes in blood sugar, allergic reactions and unintended hormonal effects. The actual risks depend on the peptide, dosage, product quality, medical history and other medications."
    },
    {
      question: "Are peptide injections safe?",
      answer: "Safety depends on the identity and quality of the product, the evidence supporting its use, appropriate prescribing, sterile preparation, accurate dosing and ongoing medical monitoring. Injectable peptides should be obtained through a legitimate medical and pharmaceutical pathway. Products sold online for research use should not be injected."
    },
    {
      question: "Who can be unsuitable for peptide therapy?",
      answer: "Treatment can be unsuitable, postponed or require specialist clearance if you are pregnant or breastfeeding, under 18 or have certain cancers, uncontrolled diabetes, significant liver or kidney disease, pancreatic or gallbladder disease, an endocrine disorder, severe gastrointestinal illness, a serious cardiovascular condition or a history of severe allergic reactions. Suitability also depends on the exact peptide and your current medications."
    },
    {
      question: "Can I purchase peptides online and inject them myself?",
      answer: "This is not recommended. Products labelled for research use can have uncertain ingredients, strength, sterility and manufacturing quality. Incorrect dosing, contamination, improper storage and unsafe injection techniques can cause serious harm. Injectable peptide treatment should be prescribed and monitored by an appropriately licensed medical professional."
    }],
    disclaimer: "Information here is general and is not medical advice. Evidence varies by product and results are not guaranteed. A consultation, health screening and signed consent form for the specific product are required before treatment.",
  },
  "micro-needling": {
    slug: "micro-needling",
    tagline: "Collagen-induction treatment for smoother, more even-looking skin",
    overview: "Micro-needling, also called collagen induction therapy, uses a sterile device with very fine needles to create controlled micro-channels in the skin. The skin's natural repair response can support collagen and elastin activity, which may gradually improve the look of texture, fine lines, enlarged pores and certain types of acne scarring. It is a skin-quality treatment rather than a lift, and results build over a course of sessions. A consultation and skin assessment are required first.",
    howItWorks: "After cleansing, a topical numbing cream may be applied for comfort. A single-use sterile needle cartridge is then passed over the treatment area at a depth chosen for your skin and concern. A suitable serum may be used to help the device glide. The tiny, controlled injuries encourage the skin to repair and renew over the following weeks.",
    benefits: ["May improve the look of uneven texture and roughness",
    "May soften the appearance of fine lines",
    "May reduce the visibility of some acne scarring and enlarged pores",
    "Supports a brighter, more even-looking complexion",
    "Can be combined with other skin treatments as part of a plan"],
    idealFor: ["Dull or uneven skin texture",
    "Fine lines and early signs of ageing",
    "Mild to moderate acne scarring (not active breakouts)",
    "Enlarged-looking pores",
    "Some stretch marks, after assessment"],
    whatToExpect: "Most clients feel light pressure or a scratching sensation once numbing has taken effect. Skin usually looks pink to red, similar to mild sunburn, for one to three days, and may feel tight or dry. Minor pinpoint bleeding, swelling or flaking can occur.",
    aftercare: "Keep the skin clean, avoid make-up for at least 24 hours, and avoid the sun, heat, saunas, swimming, exfoliants, retinoids and active acids for the period your practitioner advises. Use a gentle moisturiser and a broad-spectrum sunscreen daily. Contact us if you notice increasing pain, pus, spreading redness, fever or any unexpected reaction.",
    duration: "About 60 minutes including numbing time. Your exact appointment length is confirmed at consultation.",
    sessions: "A course of sessions spaced several weeks apart is usually recommended. The number depends on your skin and goals and is reviewed as you go.",
    faqs: [{
      question: "Does micro-needling hurt?",
      answer: "Numbing cream is usually applied first, so most clients describe pressure or a scratching feeling rather than pain. Bony areas can feel more sensitive. Tell your practitioner at any time if you are uncomfortable."
    },
    {
      question: "Who should not have micro-needling?",
      answer: "Treatment may be postponed or unsuitable if you are pregnant or breastfeeding, have active acne, cold sores, eczema, psoriasis or infection in the area, a bleeding disorder, a history of keloid scarring, poorly controlled diabetes, or have recently used isotretinoin. Please disclose all medicines and skin conditions at consultation."
    },
    {
      question: "Is micro-needling the same as a Vampire Facial or Morpheus8?",
      answer: "They are related. A Vampire Facial combines micro-needling with your own platelet-rich plasma (PRP). Morpheus8 adds radiofrequency energy through the needles for deeper tightening. Your consultation will help decide which, if any, suits you."
    }],
    disclaimer: "Results vary from person to person and are not guaranteed. A consultation, skin assessment and signed consent form are required before treatment.",
  },
  "vampire-facial": {
    slug: "vampire-facial",
    tagline: "Micro-needling with your own platelet-rich plasma (PRP)",
    overview: "A Vampire Facial combines micro-needling with platelet-rich plasma (PRP) prepared from a small sample of your own blood. PRP contains growth factors that are applied to the skin during micro-needling, with the aim of supporting the skin's natural renewal. Clients often choose it for dullness, texture, fine lines and some acne scarring. Evidence for PRP in skin rejuvenation is still developing, so results vary and are not guaranteed. A consultation, health screening and signed consent are required.",
    howItWorks: "A small amount of blood is drawn from your arm, usually similar to a routine blood test. The sample is spun in a centrifuge to separate the platelet-rich plasma. After numbing cream, the skin is micro-needled with a single-use sterile cartridge and the PRP is applied over, and worked into, the treated skin. Because PRP comes from your own blood, the risk of an allergic reaction to it is low, but the blood draw and needling still carry risks that will be explained.",
    benefits: ["May improve skin texture and tone",
    "May soften the look of fine lines",
    "May reduce the visibility of some acne scarring",
    "Supports a brighter, healthier-looking glow",
    "Uses your own plasma rather than a synthetic product"],
    idealFor: ["Dull, tired-looking skin",
    "Uneven texture or enlarged-looking pores",
    "Fine lines and early signs of ageing",
    "Mild to moderate acne scarring (not active acne)",
    "Clients comfortable with a small blood draw"],
    whatToExpect: "Expect a brief blood draw, then numbing, then micro-needling with PRP. The skin is usually red and may look slightly bruised or swollen for a few days. Bruising at the blood-draw site is possible. Most people return to normal routines within a few days, but plan around visible redness.",
    aftercare: "Leave the PRP on the skin for the time advised (often several hours). Avoid make-up, sun, heat, sweating, swimming, alcohol, exfoliants, retinoids and active acids for the period your practitioner gives you. Use a gentle cleanser, moisturiser and daily sunscreen once allowed. Contact us if you develop increasing pain, pus, spreading redness, fever or unusual bruising.",
    duration: "About 90 minutes, including the blood draw, preparation and numbing. Confirmed at consultation.",
    sessions: "A short course spaced several weeks apart is commonly suggested, followed by occasional maintenance. Your plan is set and reviewed at consultation.",
    faqs: [{
      question: "Who should not have a Vampire Facial?",
      answer: "It may be unsuitable or need medical clearance if you are pregnant or breastfeeding, have a blood or platelet disorder, anaemia, are on blood thinners, have active skin infection, cold sores, active acne in the area, cancer, a history of keloids or a fear of needles that makes a blood draw unsafe. Please disclose all medicines and supplements."
    },
    {
      question: "Is the blood draw painful?",
      answer: "It feels like a normal blood test: a quick pinch. A small bruise can appear at the site."
    },
    {
      question: "When will I see results?",
      answer: "Any glow straight after treatment is mostly temporary. Changes in texture and fine lines, if they occur, tend to develop gradually over weeks as the skin renews."
    }],
    disclaimer: "Results vary and are not guaranteed. PRP evidence is still developing. A consultation, health screening and signed consent form are required before treatment.",
  },
  "morpheus8": {
    slug: "morpheus8",
    tagline: "Radiofrequency micro-needling to firm and refine the skin",
    overview: "Morpheus8 is a radiofrequency (RF) micro-needling treatment. Fine needles deliver controlled radiofrequency energy beneath the surface of the skin, combining the collagen-stimulating effect of micro-needling with heat in the deeper layers. It is used to support firmer, smoother-looking skin on the face, neck and selected body areas, and to improve the look of texture, some acne scarring and mild laxity. It is not a surgical lift, and results develop gradually. A consultation and skin assessment are required to decide whether it suits you.",
    howItWorks: "After cleansing, numbing cream is applied and left to work. The handpiece is pressed to the skin in a mapped pattern; its needles enter the skin and release short pulses of radiofrequency energy at depths chosen for the area. This controlled heat and micro-injury prompt the skin's repair process, which supports new collagen over the following months.",
    benefits: ["May improve the look of mild skin laxity",
    "Supports firmer, smoother-looking skin",
    "May refine texture and the look of acne scarring",
    "May help define the jawline and neck area",
    "Can treat face and selected body areas"],
    idealFor: ["Mild to moderate skin laxity on the face, jawline or neck",
    "Uneven texture and enlarged-looking pores",
    "Acne scarring (not active acne)",
    "Selected body areas such as the abdomen, arms or knees, after assessment",
    "Clients looking for a non-surgical option with some downtime"],
    whatToExpect: "With numbing, most clients feel heat and prickling, stronger over bony areas. Afterwards the skin is usually red and swollen for a few days, and may show small grid marks, dryness or flaking. Bruising is possible. Plan for a few days of visible redness.",
    aftercare: "Keep the area clean, avoid make-up for at least 24 hours, and avoid the sun, heat, saunas, intense exercise, exfoliants, retinoids and active acids for the period advised. Moisturise and use a broad-spectrum sunscreen daily. Contact us if you notice blistering, increasing pain, pus, spreading redness, fever or unusual changes in skin colour.",
    duration: "About 60 to 90 minutes including numbing, depending on the area. Confirmed at consultation.",
    sessions: "Often one to three sessions spaced several weeks apart, with results continuing to develop for months. Your plan is set and reviewed at consultation.",
    faqs: [{
      question: "How is Morpheus8 different from regular micro-needling?",
      answer: "Regular micro-needling creates controlled micro-channels only. Morpheus8 also delivers radiofrequency heat through the needles at chosen depths, which is aimed at deeper firming. It usually involves more downtime."
    },
    {
      question: "Who should not have Morpheus8?",
      answer: "It may be unsuitable or postponed if you are pregnant or breastfeeding, have a pacemaker or other implanted electronic device, metal implants in the area, active infection, cold sores or acne in the area, a bleeding disorder, a history of keloids, recent isotretinoin use, recent fillers in the area, or certain autoimmune conditions. Please disclose all medicines and treatments."
    },
    {
      question: "Is there downtime?",
      answer: "Yes, usually a few days of redness and swelling, sometimes longer on the body or at higher settings. Your practitioner will explain what to expect for your plan."
    }],
    disclaimer: "Results vary and are not guaranteed. A consultation, skin assessment and signed consent form are required before treatment.",
  },
  "body-contouring": {
    slug: "body-contouring",
    tagline: "Shape, smooth and refine targeted areas",
    overview: "Non surgical body contouring uses selected aesthetic technologies to improve the shape, firmness and visible definition of targeted areas without traditional surgery. Depending on your concerns and the treatment selected, it can reduce small areas of unwanted fat, support firmer looking skin, soften the appearance of cellulite, stimulate selected muscles or address temporary puffiness. At Melt Elite Aesthetics, your body is assessed before treatment to determine whether the area is mainly affected by localised fat, loose skin, reduced muscle tone, fluid retention or a combination of factors.",
    howItWorks: "Body contouring is not one standard procedure. Your personalised plan can include ultrasound cavitation for localised fat, radiofrequency for skin firmness, vacuum assisted treatment for tissue mobilisation and the appearance of cellulite, muscle stimulation for visible conditioning or lymphatic drainage for temporary fluid retention. The selected handpiece, applicator or treatment pad is positioned over the targeted area and adjusted according to your body, comfort and the intended result. Each technology works differently, so the recommended method, settings, appointment length and number of sessions will depend on what the area actually requires.",
    benefits: ["Can improve the visible shape of targeted body areas",
    "Can reduce the appearance of small pockets of resistant fat",
    "Can create a more defined waistline",
    "Can support firmer and smoother looking skin",
    "Can improve the appearance of mild skin looseness",
    "Can soften the visible texture of cellulite",
    "Can enhance existing curves and body contours",
    "Can support muscle conditioning and visible definition",
    "Can reduce the appearance of temporary puffiness when drainage is appropriate",
    "Can address more than one body concern through a personalised programme",
    "Provides a non surgical approach to contour refinement",
    "Can complement a healthy and active lifestyle"],
    idealFor: ["Small areas of localised or resistant fat",
    "Limited definition around the waist",
    "Fullness affecting the abdomen or flanks",
    "Mildly loose or less firm looking skin",
    "Visible cellulite or uneven texture",
    "Reduced muscle tone in selected areas",
    "Temporary puffiness or fluid related fullness",
    "Changes in body shape following weight loss",
    "Clients who are reasonably close to a stable weight",
    "Concerns affecting the upper or lower abdomen",
    "The waist, hips, flanks or lower back",
    "The upper back or bra line area",
    "The upper arms, thighs, buttocks or knees",
    "Clients seeking targeted improvement without traditional surgery"],
    whatToExpect: "Your appointment begins with an assessment of the area, your desired result, weight history, pregnancy history, previous procedures, lifestyle and relevant medical conditions. The practitioner will determine whether the concern is mainly related to fat, skin, muscle, fluid or natural body structure. The area can then be cleansed, photographed, measured or marked before a gel, protective layer or applicator is placed on the skin. Depending on the technology selected, you can experience warmth, cooling, suction, pressure, vibration, tingling or repeated muscle contractions. Treatment settings can be adjusted according to your comfort and response. Tell your practitioner immediately if you experience burning, sharp pain, excessive heat or severe discomfort.",
    aftercare: "Follow the instructions provided for the particular technology used during your appointment. Keep the treated area clean and maintain your normal hydration unless medically restricted. Avoid scratching, rubbing, picking or applying harsh products to sensitive skin. Excessive heat, strenuous exercise, alcohol, massage or particular skincare products can need to be temporarily avoided depending on the procedure. Wear comfortable clothing if the area feels tender and continue normal light movement unless instructed otherwise. Contact Melt Elite Aesthetics if you experience blistering, severe or worsening pain, excessive swelling, unusual discolouration, increasing numbness or another unexpected reaction.",
    duration: "Appointment length depends on the technology selected, the size and number of areas being treated and whether more than one suitable method is included. Your expected treatment time, preparation requirements and recovery period will be explained during your consultation.",
    sessions: "Some body contouring procedures are planned as a carefully spaced series, while others can require fewer appointments. The number and frequency of sessions depend on the selected technology, size of the area, type of concern, desired improvement, safety limitations and your response. Progress can be reviewed throughout the programme so the plan can be adjusted where appropriate. More sessions do not automatically produce a better result.",
    faqs: [{
      question: "When can I notice results?",
      answer: "Some clients can notice temporary smoothing, reduced puffiness or improved firmness shortly after a session. Changes involving localised fat reduction, muscle conditioning or collagen development generally become visible more gradually. The timeline depends on the technology, treatment area, tissue present, skin and muscle condition, general health, lifestyle and individual response."
    },
    {
      question: "Is body contouring a weight loss treatment?",
      answer: "No. Non surgical body contouring is intended to improve selected areas rather than cause major overall weight loss or treat obesity. It is generally most appropriate for clients who are reasonably close to a stable weight but have a particular area that lacks firmness, definition or proportion."
    },
    {
      question: "What body contouring treatments can be used?",
      answer: "Depending on the services available and your suitability, treatment can include ultrasound cavitation, radiofrequency, vacuum assisted therapy, muscle stimulation or lymphatic drainage. Each method addresses a different concern and should be recommended according to what is affecting the area."
    },
    {
      question: "Can different body contouring treatments be combined?",
      answer: "Yes, when each method has a clear purpose and the combination is suitable for your body. One treatment can target localised fat while another addresses skin firmness, muscle condition or temporary fluid retention. Combining several procedures without a clear reason does not guarantee a stronger result."
    },
    {
      question: "Does body contouring hurt?",
      answer: "Comfort levels vary according to the technology, treatment area and individual sensitivity. You can experience warmth, cooling, pressure, suction, vibration, tingling or strong muscle contractions. These sensations can feel unusual or intense, but treatment should not cause burning, sharp pain or severe discomfort."
    },
    {
      question: "Is there downtime?",
      answer: "Many non surgical body contouring treatments require little interruption to your normal routine. Depending on the procedure, temporary redness, swelling, tenderness, bruising, numbness, tingling, muscle soreness, skin sensitivity, firmness or small lumps beneath the skin can occur while the area settles."
    },
    {
      question: "How long can the results last?",
      answer: "The duration of improvement depends on the procedure and what happens after your programme. Results can be easier to maintain with a reasonably stable weight, regular physical activity, balanced nutrition, normal hydration and suitable maintenance care. Body contouring cannot prevent future changes caused by weight fluctuation, pregnancy, ageing, hormones or reduced skin firmness."
    },
    {
      question: "Can body contouring remove cellulite?",
      answer: "Selected treatments can soften the visible texture of cellulite and temporarily create a smoother appearance. Cellulite is influenced by connective tissue, fat distribution, skin quality, hormones and genetics, so complete or permanent removal cannot be guaranteed."
    },
    {
      question: "Can body contouring tighten loose skin?",
      answer: "Radiofrequency and certain other technologies can support collagen activity and improve the appearance of mild skin looseness. Non surgical treatments cannot reproduce the amount of tissue removal or lifting achieved through surgery, particularly when substantial excess skin is present."
    },
    {
      question: "Is non surgical body contouring safe?",
      answer: "Body contouring can be performed safely when the client is properly screened and trained practitioners use suitable equipment, settings and treatment protocols. Possible adverse effects vary by technology and can include burns, blistering, bruising, pigmentation changes, altered sensation, infection, scarring, persistent pain, muscle or nerve injury, uneven contours and an unsatisfactory cosmetic result."
    },
    {
      question: "Who can be unsuitable for body contouring?",
      answer: "Treatment can be postponed, changed or require medical clearance if you are pregnant or breastfeeding; have a pacemaker, implanted electronic device or metal near the area; or have heart, liver or kidney disease, a clotting disorder, uncontrolled diabetes, a hernia, impaired healing or reduced sensation. Active infection, open wounds, unexplained swelling, recent surgery and blood thinning medication must also be disclosed."
    },
    {
      question: "Which body contouring treatment is right for me?",
      answer: "The appropriate method depends on whether the area is affected mainly by localised fat, loose skin, reduced muscle tone, temporary fluid retention or natural body structure. Melt Elite Aesthetics will assess the area and recommend one suitable treatment or a structured programme based on your actual needs and realistic goals."
    }],
  },
  "iv-therapy": {
    slug: "iv-therapy",
    tagline: "Consultation-led intravenous infusions for hydration, wellness and recovery",
    overview: "IV therapy delivers a tailored blend of fluids, vitamins, minerals or amino acids directly into the bloodstream through a small cannula. Because the infusion bypasses digestion, the selected nutrients become available to the body more efficiently than many oral options. At Melt Elite Aesthetics, every IV appointment begins with a health review so the drip recommended reflects your current wellness, hydration, lifestyle and any relevant medical history. IV therapy is intended to support general wellbeing and recovery rather than treat, diagnose or cure medical conditions.",
    howItWorks: "During your consultation, your practitioner will discuss your goals, review your health history and confirm that IV therapy is appropriate for you. A suitable formulation is then prepared. A fine cannula is placed in a vein, usually in the arm or the back of the hand, and the infusion is delivered gradually while you rest in a comfortable treatment chair. Your vital signs, comfort and the infusion site are monitored throughout. Once the drip is complete, the cannula is removed and the site is dressed.",
    benefits: [
      "Supports hydration and fluid balance",
      "Delivers selected vitamins and minerals directly to the bloodstream",
      "May support energy levels and general wellbeing",
      "May support recovery after travel, illness or strenuous activity",
      "Can complement skin, hair and nail wellness routines",
      "May support immune function as part of a broader lifestyle",
      "Personalised formulations based on your consultation",
      "Administered in a calm, private clinical setting"
    ],
    idealFor: [
      "General wellness and hydration support",
      "Fatigue related to lifestyle, travel or busy schedules",
      "Recovery after dehydration, mild illness or long flights",
      "Support alongside fitness, training or event preparation",
      "Skin, hair and nail wellness routines",
      "Occasional immune support",
      "Clients seeking a considered, consultation-led approach to wellness"
    ],
    whatToExpect: "Your appointment begins with a short health check, including blood pressure and a review of any medication, allergies or relevant conditions. Once you are settled, the cannula is placed and the drip begins. Most infusions take between 30 and 60 minutes, during which you can relax, read or rest. You may feel a brief pinch on insertion, mild coolness along the arm as the fluid enters, or a temporary taste sensation depending on the formulation. Your practitioner will remain nearby and monitor you throughout.",
    aftercare: "Keep the small dressing in place for a few hours and avoid heavy lifting with the treated arm for the rest of the day. Continue drinking water, eat as normal and resume light activity. Mild bruising or tenderness at the cannula site may occur and usually settles quickly. Contact Melt Elite Aesthetics promptly if you notice increasing redness, swelling, warmth, discharge, fever or any unexpected reaction. Instructions provided by your practitioner should always take priority.",
    duration: "Most IV therapy sessions take 30 to 60 minutes, plus a short consultation and post-infusion rest. Your expected appointment length will be confirmed at booking based on the formulation selected.",
    sessions: "Some clients choose a single IV session for occasional support, while others follow a spaced schedule as part of an ongoing wellness routine. Frequency should always be based on reassessment and how you respond rather than a fixed package alone.",
    faqs: [
      { question: "Does IV therapy hurt?", answer: "You may feel a brief pinch when the cannula is inserted and a cool sensation along the arm as the fluid enters. Most clients find the experience comfortable and relaxing." },
      { question: "How quickly will I feel a difference?", answer: "Some clients notice improved hydration or a refreshed feeling soon after treatment. Other effects may be more gradual and depend on your baseline wellness, lifestyle, sleep, nutrition and the formulation selected." },
      { question: "Is IV therapy a treatment for medical conditions?", answer: "No. IV therapy at Melt Elite Aesthetics is intended to support general wellness, hydration and recovery. It is not a substitute for medical care, prescribed treatment or advice from your doctor." },
      { question: "Is there downtime?", answer: "Most clients return to their normal day after treatment. Mild bruising or tenderness at the cannula site may occur and usually settles quickly." },
      { question: "Who may not be suitable for IV therapy?", answer: "IV therapy may need to be postponed or medically cleared if you are pregnant or breastfeeding, have kidney, liver or heart conditions, a bleeding or clotting disorder, an active infection, allergies to any of the ingredients, or take medication that may interact with the formulation. Always disclose your full health history at consultation." }
    ],
    disclaimer: "IV therapy is a wellness service and is not intended to diagnose, treat or cure any medical condition. A consultation is required and treatment is only provided when clinically appropriate."
  },
};