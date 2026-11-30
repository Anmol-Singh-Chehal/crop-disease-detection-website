const content = {
  en: {
    home: {
      hero: {
        eyebrow: "AI-Powered · Crop Disease Detection",

        title: {
          firstLine: "Read the crop",
          secondLine: "before it reads you.",
        },

        description:
          "Select your crop, upload a leaf photo, and get a full field report back — disease name, confidence score, and exactly what to do next. Built by four agriculture-tech students for farmers growing maize, rice, eggplant, and more.",

        buttons: {
          upload: "Upload Image",
          learnMore: "Learn More",
        },

        statistics: {
          leavesScanned: {
            value: 42800,
            suffix: "+",
            text: "leaves scanned",
          },

          modelConfidence: {
            value: 99.61,
            decimals: 2,
            suffix: "%",
            text: "model confidence avg.",
          },

          diseasesCatalogued: {
            value: 118,
            text: "diseases catalogued",
          },
        },

        imageAlt: "Maize crop",
      },

      whyAgriSense: {
        eyebrow: "why agrisense",

        heading:
          "Everything a plant pathologist would check — now in your pocket",

        cards: [
          {
            icon: "fa-bolt",
            title: "Instant field reports",
            description:
              "Select your crop, drop in a photo, and get a structured diagnosis back in seconds — disease name, confidence, prevention, and pesticide guidance in one card.",
          },
          {
            icon: "fa-seedling",
            title: "Maize, rice & more",
            description:
              "Our models are trained on maize, rice, and eggplant to start, with more crops and disease classes being added as we grow the library.",
          },
          {
            icon: "fa-chart-line",
            title: "Track every scan",
            description:
              "Every upload lands in your dashboard, so you can watch disease patterns across fields and seasons and save any report as a PDF.",
          },
        ],
      },

      howItWorks: {
        eyebrow: "how it works?",

        heading: "Three steps, one field report.",

        steps: [
          {
            stepText: "01 / select & upload",
            title: "Select your crop, then upload a leaf photo",
            description:
              "Choose the crop type from the dropdown, then drag in a photo or use your phone camera directly on the Detection page. JPG, PNG, or WEBP.",
          },
          {
            stepText: "02 / ANALYZE",
            title: "Click Analyze and let the model work",
            description:
              "Leaf pattern, discoloration, and lesion shape are compared against our trained disease library for that crop.",
          },
          {
            stepText: "03 / RESULTS",
            title: "Get a full field report you can save",
            description:
              "Disease name, confidence, prevention, pesticide recommendations, and desi field tips — all in one card you can save as a PDF.",
          },
        ],
      },

      benefits: {
        eyebrow: "benefits",

        heading:
          "Built for the person walking the rows, not just the lab.",

        cards: [
          {
            icon: "fa-clock",
            title: "Catch it early",
            description:
              "Spot disease while it's still one leaf, not one hectare, and stop it before it spreads across the field.",
          },
          {
            icon: "fa-leaf",
            title: "Prevention & pesticides, side by side",
            description:
              "Every report pairs practical prevention steps with the right chemical or organic treatment for that disease.",
          },
          {
            icon: "fa-language",
            title: "Multilingual by design",
            description:
              "Available in English and Hindi today, with more regional languages on the way so every farmer can read their report.",
          },
        ],

        imageAlt: "Crop field",
      },

      faq: {
        eyebrow: "quick answers",

        heading: "Frequently asked questions.",

        questions: [
          "Is AgriSense free to use?",
          "Which crops are supported?",
          "Which languages does AgriSense support?",
        ],

        answers: [
          "The core detection tool is free for individual farmers. Cooperatives and agri-businesses can unlock bulk scanning on a paid plan.",
          "AgriSense currently detects diseases in maize and rice, with eggplant and other crops being added as our model library grows. See the full list on the Crop Information page.",
          "AgriSense is available in English and Hindi today. We're a student-built project and are actively working on adding more regional languages.",
        ],

        viewAll: "View all FAQs",
      },
    },

    about: {
      story: {
        eyebrow: "our story",

        title: {
          firstLine: "Started as a college project,",
          secondLine: "not a boardroom pitch.",
        },

        description:
          "AgriSense began as a project between four students who kept hearing the same story from farmers — a disease caught too late costs an entire season. We set out to build a model that could catch it early, explain it clearly, and tell you exactly what to do next, in a language you actually speak.",

        imageAlt: "AgriSense story",
      },

      values: [
        {
          icon: "fa-bullseye",
          title: "Our mission",
          description:
            "Reduce crop loss from disease by putting an accurate, easy-to-read diagnosis and a clear prevention plan in every farmer's hands.",
        },
        {
          icon: "fa-binoculars",
          title: "Our vision",
          description:
            "A future where disease detection, prevention, and pesticide guidance are available in every regional language, for every major crop.",
        },
        {
          icon: "fa-hand-holding-heart",
          title: "Our values",
          description:
            "Field-useful over lab-perfect. We'd rather ship a report a farmer can act on today than a model that only impresses in a demo.",
        },
      ],

      team: {
        eyebrow: "the team",

        heading:
          "Four students building for the field, not just the classroom.",

        members: [
          {
            name: "Karanveer Singh Harika",
            role: "Co-founder, ML & Model Training",
            imageAlt: "Karanveer Singh Harika",
          },
          {
            name: "Anmol Singh",
            role: "Co-founder, Frontend & Product",
            imageAlt: "Anmol Singh",
          },
          {
            name: "Rohan Kumar Prajesh",
            role: "Co-founder, Backend & Infrastructure",
            imageAlt: "Rohan Kumar Prajesh",
          },
          {
            name: "Gaurav Saini",
            role: "Co-founder, Research & Agronomy Content",
            imageAlt: "Gaurav Saini",
          },
        ],
      },
    },

    detection: {
      header: {
        eyebrow: "scan a leaf",
        heading: "Select a crop, upload a photo, get a field report.",
        description:
          "Choose your crop type, upload a leaf image, click Analyze, and our AI model will identify the disease and how to treat it.",
      },

      cropSelection: {
        label: "Select crop",
        placeholder: "Select crop type",
        maize: "Corn / Maize",
        rice: "Rice",
        helperText:
          "Select the crop before uploading images for analysis. More crops, including eggplant, are being added soon.",
      },

      tips: {
        title: "Tips for a clean scan",
        items: [
          "Photograph a single leaf against a plain background.",
          "Use natural daylight — avoid harsh flash.",
          "Fill the frame; get close to the affected area.",
          "Include both healthy and spotted regions if visible.",
        ],
      },
    },

    profile: {
      role: "AgriSense User",

      buttons: {
        resetPassword: "Reset Password",
        editProfile: "Edit Profile",
      },

      details: {
        firstName: "First Name",
        lastName: "Last Name",
        email: "Email",
        selectedTheme: "Selected Theme",
      },

      stats: {
        totalScans: "Total Scans",
      },

      user: {
        firstName: "Anmol",
        lastName: "Singh",
        email: "anmol@gmail.com",
        theme: "Dark",
        totalScans: 152,
      },

      images: {
        profileAlt: "User profile image",
        coverAlt: "Profile cover image",
      },
    },

    contact: {
      header: {
        eyebrow: "get in touch",
        heading: "Questions, feedback, or a crop we should add next — we read every message.",
      },

      form: {
        title: "Send a message",

        fields: {
          name: {
            label: "Name",
          },

          email: {
            label: "Email",
            description: "We'll send updates to this address.",
          },

          subject: {
            label: "Subject",
          },

          message: {
            label: "Message",
          },
        },

        button: "Send Message",
      },

      information: {
        office: {
          title: "Office",
          description:
            "Plot 12, AgriTech Park, Patiala, Punjab 147001, India",
        },

        phone: {
          title: "Phone",
          description: "+91 98765 43210",
        },

        email: {
          title: "Email",
          description: "hello@agrisense.example",
        },
      },
    },

    navbar: {
      navigation: {
        home: "Home",
        detection: "Detection",
        about: "About Us",
        contact: "Contact Us",
      },

      actions: {
        signUp: "Sign Up",
        language: "Toggle language",
      },

      account: {
        title: "My Account",
        profile: "Profile",
        history: "Prediction History",
        signOut: "Sign Out",
      },

      language: {
        english: "EN",
        hindi: "हि",
      },

      images: {
        logoAlt: "AgriSense logo",
        profileAlt: "User profile",
      },
    },

    footer: {
      cta: {
        heading: "Got a leaf that doesn't look right?",
        description:
          "Select your crop and run your first scan in under a minute, or reach out to our team for a second opinion.",
        scanButton: "Start a Scan",
        contactButton: "Contact Us",
      },

      brand: {
        description:
          "A student-built, field-report style AI assistant that scouts your maize, rice, and eggplant photos for disease, so you catch trouble — and know exactly how to treat it — before it spreads.",
      },

      explore: {
        title: "Explore",
        diseaseDetection: "Disease Detection",
        diseaseLibrary: "Disease Library",
        cropInformation: "Crop Information",
        dashboard: "Dashboard",
      },

      company: {
        title: "Company",
        about: "About Us",
        faq: "FAQ",
        contact: "Contact Us",
        howItWorks: "How It Works?",
      },

      bottom: {
        copyright: "© 2026 AgriSense Labs. All rights reserved.",
        disclaimer: "Student project — for educational and field-guidance purposes only.",
      },

      images: {
        logoAlt: "AgriSense logo",
      },
    },

    // =====================================================
    // RESULTS - ENGLISH
    // =====================================================

    results: {
      noResults: {
        title: "No results available",
        button: "Scan an image",
      },

      header: {
        scanAnother: "Scan another image",
        maize: "Corn / Maize",
        rice: "Rice",
        reportTitle: "Field Report",
        description:
          "Detailed AI analysis of your uploaded leaf images, including disease identification, confidence, prevention, pesticide recommendations, and practical field guidance.",
      },

      prediction: "Prediction",

      confidence: {
        title: "Model confidence",
        high: "High confidence",
        moderate: "Moderate confidence",
        low: "Low confidence",
      },

      sections: {
        overview: "Disease Overview",
        prevention: "Recommended Prevention",
        pesticides: "Chemical / Pesticide Management",
        desiTips: "Traditional & Practical Field Tips",
        immediateActions: "What To Do Now",
        monitoring: "Monitoring Checklist",
        disclaimer: "Important Safety Note",
      },

      confidenceText: {
        high:
          "The model has relatively high confidence in this prediction. Continue field inspection before taking major treatment decisions.",
        moderate:
          "The model has moderate confidence. Compare the visible symptoms with the crop condition and consider expert confirmation.",
        low:
          "The model has lower confidence. Do not rely on this prediction alone. Inspect the plant carefully and consult an agriculture expert if needed.",
      },

      prevention: {
        title: "Recommended Prevention",

        fallback: [
          "Monitor the crop regularly for changes in leaf color, spots, lesions, wilting, or abnormal growth.",
          "Remove severely affected plant material when practical, and take it away from healthy plants.",
          "Maintain good field sanitation and clean irrigation channels.",
          "Avoid unnecessary moisture, overcrowding, and prolonged leaf wetness.",
          "Use healthy, disease-free planting material and rotate crops where possible.",
          "Follow locally recommended crop disease-management practices and consult your nearest KVK for confirmation.",
        ],

        diseases: {
          "Abiotic Disease": [
            "Maintain proper and consistent soil moisture — avoid both waterlogging and drought stress.",
            "Avoid excessive nitrogen and unnecessary fertilizer application.",
            "Maintain adequate nitrogen, phosphorus, potassium, and micronutrient levels through soil testing.",
            "Correct visible nutrient deficiencies only after confirming the likely deficiency.",
            "Improve field drainage where waterlogging occurs.",
            "Monitor drought, heat, cold, salinity, and other environmental stresses closely.",
            "Maintain appropriate plant spacing and avoid unnecessary competition for nutrients and light.",
            "Inspect plants regularly for changes in growth, color, or leaf condition.",
          ],

          Curvularia: [
            "Remove severely infected leaves and dispose of them away from healthy plants.",
            "Avoid prolonged leaf wetness by timing irrigation carefully.",
            "Improve air circulation between plants through proper spacing.",
            "Avoid unnecessary overhead irrigation; water at the root zone where practical.",
            "Remove infected crop debris after harvest to reduce carryover.",
            "Avoid dense planting where it increases humidity around the canopy.",
            "Monitor nearby plants regularly, since the disease can spread through infected material.",
            "Rotate with a non-host crop for at least one season if infection was severe.",
          ],

          Healthy: [
            "Continue regular crop monitoring — walk the field at least twice a week.",
            "Maintain consistent and appropriate irrigation for the growth stage.",
            "Keep the field free from excessive weeds that compete for nutrients.",
            "Continue balanced fertilization based on crop and soil requirements.",
            "Maintain good field sanitation and remove crop debris promptly.",
            "Use healthy and quality planting material for the next cycle.",
            "Inspect leaves regularly for early disease symptoms, even when the crop looks fine.",
            "Avoid unnecessary pesticide application when the crop is healthy.",
          ],

          Helminthosporiosis: [
            "Remove severely infected plant material when practical.",
            "Avoid excessive moisture and prolonged leaf wetness, especially overnight.",
            "Maintain good field sanitation throughout the season.",
            "Remove infected crop debris after harvest.",
            "Use healthy and disease-free planting material or certified seed.",
            "Avoid excessive plant density that limits airflow.",
            "Maintain balanced crop nutrition, particularly potassium.",
            "Monitor the field regularly for expanding leaf lesions.",
          ],

          Rust: [
            "Monitor plants regularly for new pustules or rust symptoms, especially on lower leaves.",
            "Remove heavily affected leaves where practical.",
            "Maintain good field sanitation and destroy volunteer plants.",
            "Avoid prolonged leaf wetness and excessive humidity.",
            "Provide adequate plant spacing and airflow through the canopy.",
            "Avoid unnecessary overhead irrigation, especially in the evening.",
            "Use resistant or tolerant varieties where locally recommended.",
            "Use fungicide management only when disease pressure justifies treatment.",
          ],

          Stripe: [
            "Remove severely affected plant material when practical.",
            "Monitor nearby plants for similar symptoms early in the season.",
            "Maintain good field sanitation and rotate crops where possible.",
            "Use healthy, certified planting material.",
            "Avoid excessive moisture and poor drainage.",
            "Maintain adequate plant spacing to reduce humidity.",
            "Inspect the crop regularly for disease spread.",
            "Use locally recommended disease-management practices when symptoms increase.",
          ],

          Virosis: [
            "Use healthy and disease-free planting material from a trusted source.",
            "Control insect vectors such as aphids, whiteflies, or leafhoppers where known to spread the virus.",
            "Remove and properly dispose of severely infected plants when practical.",
            "Keep weeds under control, since they can harbor viruses and insect vectors.",
            "Avoid unnecessary movement of infected plant material between healthy plants.",
            "Use virus-resistant or tolerant varieties where locally recommended.",
            "Monitor the crop regularly for mosaic patterns, leaf curling, yellowing, stunting, or abnormal growth.",
            "Maintain good field sanitation and remove volunteer plants that may harbor infection.",
          ],

          "Bacterial Leaf Blight": [
            "Use healthy and disease-free seeds or planting material.",
            "Avoid excessive nitrogen fertilizer application.",
            "Maintain proper field drainage and avoid deep standing water.",
            "Avoid unnecessary standing water when disease symptoms are present.",
            "Remove or properly manage infected crop residues after harvest.",
            "Avoid unnecessary movement through wet fields, which can spread bacteria.",
            "Use resistant rice varieties where locally recommended.",
            "Monitor leaves for water-soaked, yellowing, or expanding lesions.",
          ],

          "Brown Spot": [
            "Use healthy and disease-free seeds, treated where recommended.",
            "Maintain adequate nitrogen and potassium nutrition.",
            "Correct confirmed nutrient deficiencies, especially potassium.",
            "Avoid prolonged drought and severe plant stress.",
            "Maintain proper and consistent irrigation.",
            "Manage infected crop residues after harvest.",
            "Avoid excessive nitrogen without balanced nutrition.",
            "Monitor regularly for expanding brown lesions on leaves and grain.",
          ],

          "Healthy Rice Leaf": [
            "Continue regular monitoring of the rice crop throughout the season.",
            "Maintain balanced irrigation throughout the growing season.",
            "Use fertilizer according to soil and crop requirements.",
            "Keep weeds under control to reduce competition and humidity.",
            "Maintain good field sanitation.",
            "Use healthy and quality planting material.",
            "Inspect leaves regularly for spots, discoloration, or lesions.",
            "Continue preventive crop-management practices even when plants appear healthy.",
          ],

          "Leaf Blast": [
            "Use blast-resistant or tolerant rice varieties where available.",
            "Avoid excessive nitrogen application, particularly late top-dressing.",
            "Maintain balanced crop nutrition with adequate potassium.",
            "Avoid unnecessarily dense planting.",
            "Maintain appropriate irrigation and avoid severe water stress.",
            "Remove or properly manage infected crop residues.",
            "Monitor leaves for spindle- or diamond-shaped lesions.",
            "Use disease-management products when disease pressure becomes significant.",
          ],

          "Leaf Scald": [
            "Use healthy and disease-free planting material.",
            "Maintain balanced nitrogen fertilization.",
            "Avoid excessive nitrogen application.",
            "Maintain proper field sanitation.",
            "Remove or properly manage infected crop residues.",
            "Avoid excessive leaf wetness from over-irrigation.",
            "Improve airflow through appropriate spacing.",
            "Monitor leaves for expanding scald-like lesions.",
          ],

          "Sheath Blight": [
            "Avoid excessive nitrogen fertilizer application.",
            "Maintain appropriate plant spacing to reduce canopy density.",
            "Improve air circulation through the crop canopy.",
            "Maintain proper water depth and drainage in the field.",
            "Remove or properly manage infected plant residues after harvest.",
            "Control weeds that can contribute to dense crop canopies.",
            "Inspect lower leaf sheaths regularly, since symptoms start there.",
            "Use recommended fungicide management when disease pressure is high.",
          ],
        },
      },

      pesticides: {
        title: "Chemical / Pesticide Management",

        subtitle:
          "Use only crop-approved products registered for the target disease in your area, and always follow the current product label.",

        safety: [
          "Always read and follow the current product label before use.",
          "Use the dose, water volume, waiting period, and application method printed on the label.",
          "Do not mix pesticides unless the combination is specifically recommended.",
          "Wear appropriate protective clothing, gloves, eye protection, and a mask/respirator when required by the label.",
          "Do not spray during strong wind, rain, or unsuitable weather.",
          "Keep people, livestock, food, and water sources away from freshly treated areas.",
          "Observe the product's pre-harvest interval before consuming or selling the crop.",
          "Rotate fungicide modes of action where appropriate to reduce resistance development.",
          "Consult the local KVK, agricultural university, or agriculture department before treating severe disease.",
        ],

        diseases: {
          "Abiotic Disease": {
            activeIngredients: [
              "Usually no fungicide or pesticide is appropriate because abiotic disorders are caused by environmental or nutritional stress, not a pathogen.",
            ],
            approach:
              "Correct the underlying cause: water stress, nutrient imbalance, salinity, heat, cold, poor drainage, or fertilizer injury. Spraying a fungicide will not fix an abiotic issue.",
          },

          Curvularia: {
            activeIngredients: [
              "Mancozeb-based fungicide",
              "Propiconazole-based fungicide",
              "Tebuconazole-based fungicide",
            ],
            approach:
              "Fungicide selection should be based on the crop, confirmed disease, local registration, and label directions. Do not repeatedly use the same fungicide mode of action to avoid resistance.",
          },

          Healthy: {
            activeIngredients: [
              "No pesticide is recommended solely because the model predicts a healthy leaf.",
            ],
            approach:
              "Avoid preventive pesticide spraying without a justified pest or disease problem — it wastes money and can harm beneficial insects.",
          },

          Helminthosporiosis: {
            activeIngredients: [
              "Mancozeb-based fungicide",
              "Propiconazole-based fungicide",
              "Tebuconazole-based fungicide",
            ],
            approach:
              "Use a crop-approved fungicide only when disease pressure warrants treatment and according to the current label directions.",
          },

          Rust: {
            activeIngredients: [
              "Propiconazole-based fungicide",
              "Tebuconazole-based fungicide",
              "Other locally registered rust-management fungicides",
            ],
            approach:
              "Begin management as soon as symptoms are confirmed and follow local agricultural recommendations for timing and dose.",
          },

          Stripe: {
            activeIngredients: [
              "Crop-specific registered fungicides may be used after confirmation.",
            ],
            approach:
              "Because 'Stripe' can refer to different diseases depending on the crop, confirm the exact disease with an expert before choosing a chemical treatment.",
          },

          Virosis: {
            activeIngredients: [
              "No pesticide directly cures a plant virus.",
              "Insect-vector management products may be used where aphids, whiteflies, or other vectors are confirmed and treatment is locally registered.",
            ],
            approach:
              "Focus on preventing spread by controlling confirmed insect vectors, removing severely infected plants, controlling weeds, and using resistant varieties where available. Do not rely on fungicides to cure viral infections.",
          },

          "Bacterial Leaf Blight": {
            activeIngredients: [
              "Copper-based bactericidal products where currently registered/recommended",
              "Other locally recommended bacterial-disease products",
            ],
            approach:
              "Water management, balanced nitrogen, sanitation, and resistant varieties are the most important tools. Antibiotic use should only follow current local agricultural recommendations and legal product registration.",
          },

          "Brown Spot": {
            activeIngredients: [
              "Mancozeb-based fungicide",
              "Propiconazole-based fungicide",
              "Other locally registered brown-spot fungicides",
            ],
            approach:
              "Correct nutritional stress first, then use a registered fungicide when disease pressure is significant.",
          },

          "Healthy Rice Leaf": {
            activeIngredients: [
              "No pesticide is recommended solely because the leaf is predicted healthy.",
            ],
            approach:
              "Continue monitoring and use pesticides only when a genuine pest or disease problem is confirmed.",
          },

          "Leaf Blast": {
            activeIngredients: [
              "Tricyclazole-based blast fungicide where currently registered",
              "Tebuconazole-based fungicide where locally recommended",
              "Other locally registered blast-management fungicides",
            ],
            approach:
              "Use disease-specific products according to the current label and local recommendation. Avoid excessive nitrogen and monitor disease development closely.",
          },

          "Leaf Scald": {
            activeIngredients: [
              "Locally registered fungicides recommended for rice leaf scald",
            ],
            approach:
              "Prioritize sanitation, balanced nutrition, moisture management, and disease monitoring over routine spraying.",
          },

          "Sheath Blight": {
            activeIngredients: [
              "Hexaconazole-based fungicide",
              "Propiconazole-based fungicide",
              "Validamycin-based fungicide",
            ],
            approach:
              "Agricultural advisories have recommended hexaconazole or validamycin/propiconazole-based management in appropriate rice situations. Follow the current local label and recommendation.",
          },
        },
      },

      desiTips: {
        title: "Traditional & Practical Field Tips",

        general: [
          "Remove a few severely infected leaves and take them away from the field rather than leaving them between healthy plants.",
          "Keep field borders and irrigation channels reasonably clean.",
          "Avoid unnecessary irrigation immediately after a disease outbreak when the disease favors prolonged leaf wetness.",
          "Use clean farm tools when moving between visibly diseased and healthy areas.",
          "Do not save seed from heavily diseased plants for the next season.",
          "Use well-decomposed farmyard manure and maintain balanced nutrition rather than relying heavily on one fertilizer.",
          "Neem-based preparations can be considered as a supplementary, lower-risk option for some pest situations, but they should not be treated as a guaranteed cure for fungal or bacterial diseases.",
          "Traditional practices should complement — not replace — proper diagnosis and recommended disease management.",
        ],

        diseases: {
          "Abiotic Disease": [
            "Check whether the problem occurs in patches that correspond with irrigation, drainage, or fertilizer placement.",
            "If leaves look scorched after fertilizer application, avoid adding more fertilizer until the cause is identified.",
            "Use well-decomposed organic matter to improve soil condition over time.",
          ],

          Curvularia: [
            "Remove badly affected leaves and do not compost them if the composting process cannot reliably destroy pathogens.",
            "Improve airflow by avoiding unnecessarily dense vegetation.",
            "Prefer morning irrigation so leaves have time to dry before nightfall.",
          ],

          Healthy: [
            "Do not spray simply because a neighboring field has disease.",
            "Walk the field regularly and inspect older and newer leaves separately.",
            "Keep a small record of disease appearance, irrigation, fertilizer, and weather.",
          ],

          Helminthosporiosis: [
            "Remove heavily infected leaves from small plots where practical.",
            "Avoid keeping the canopy continuously wet.",
            "Use clean seed and avoid repeatedly planting seed saved from heavily infected crops.",
          ],

          Rust: [
            "Scout the field edges first, since disease can appear in localized areas.",
            "Remove severely affected leaves in small gardens where practical.",
            "Avoid excessive nitrogen that produces overly lush, disease-prone foliage.",
          ],

          Stripe: [
            "Mark affected patches with a simple field marker so you can check whether symptoms are expanding.",
            "Inspect nearby plants before the next irrigation.",
            "Do not move contaminated plant material around the field.",
          ],

          Virosis: [
            "Remove severely infected plants early and keep them away from healthy plants.",
            "Control weeds around the field because they may harbor viruses or insect vectors.",
            "Check the undersides of leaves for aphids, whiteflies, or other small insects.",
            "Avoid moving tools or plant material from infected areas to healthy areas without cleaning them.",
            "Use healthy seedlings and disease-free planting material.",
            "Do not assume that a fungicide will cure a viral disease.",
          ],

          "Bacterial Leaf Blight": [
            "If symptoms appear in a wet rice field, review drainage and avoid unnecessary standing water.",
            "Avoid walking through wet infected patches and then moving directly into healthy areas.",
            "Do not apply extra urea simply because plants look pale until nutrient deficiency is confirmed.",
            "Use clean seed and resistant varieties where available.",
          ],

          "Brown Spot": [
            "Pay special attention to fields with poor nutrition or drought stress.",
            "Maintain soil fertility rather than repeatedly correcting the crop after symptoms appear.",
            "Remove heavily infected residues after harvest.",
          ],

          "Healthy Rice Leaf": [
            "Continue scouting even when the crop looks healthy.",
            "Use clean seed and maintain balanced irrigation.",
            "Avoid unnecessary fungicide sprays.",
          ],

          "Leaf Blast": [
            "Avoid excessive nitrogen, especially when the canopy is already very lush.",
            "Inspect leaves after periods of humid or cloudy weather.",
            "Maintain balanced irrigation and avoid severe water stress.",
          ],

          "Leaf Scald": [
            "Remove heavily affected material from small plots where practical.",
            "Improve airflow through appropriate spacing.",
            "Avoid keeping the crop continuously wet.",
          ],

          "Sheath Blight": [
            "Avoid overly dense planting.",
            "Inspect the lower leaf sheaths because early symptoms may be easier to notice there.",
            "Keep weeds under control to improve airflow through the crop canopy.",
            "Avoid unnecessary excess nitrogen.",
          ],
        },
      },

      immediateActions: {
        title: "What To Do Now",

        items: [
          "Confirm that the uploaded image clearly shows the leaf.",
          "Compare the predicted disease with the visible symptoms.",
          "Inspect several plants rather than relying on one leaf.",
          "Check recent irrigation, rainfall, fertilizer application, and weather conditions.",
          "Remove severely diseased plant material where practical.",
          "Improve sanitation and field airflow.",
          "Do not immediately spray a pesticide solely from an AI prediction.",
          "For severe or rapidly spreading disease, contact a local agriculture expert or KVK.",
        ],
      },

      monitoring: {
        title: "Monitoring Checklist",

        items: [
          "Check whether new leaves are developing symptoms.",
          "Estimate whether the affected area is increasing.",
          "Inspect neighboring plants.",
          "Check lower leaves and plant bases.",
          "Review recent irrigation and rainfall.",
          "Review recent fertilizer application.",
          "Record the date when symptoms were first noticed.",
          "Take another clear photograph after monitoring if symptoms change.",
        ],
      },

      pdf: {
        saveButton: "Save Report as PDF",
        generating: "Generating PDF...",
        generated: "Report saved successfully",
        title: "AgriSense Field Report",
        crop: "Crop",
        disease: "Disease",
        confidence: "Confidence",
        generatedOn: "Generated on",
        overview: "Disease Overview",
        prevention: "Recommended Prevention",
        pesticides: "Chemical / Pesticide Management",
        desiTips: "Traditional & Practical Field Tips",
        monitoring: "Monitoring Checklist",
        safety: "Safety Disclaimer",
      },
    },
  },

  // =====================================================
  // HINDI
  // =====================================================

  hi: {
    home: {
      hero: {
        eyebrow: "AI-संचालित · फसल रोग पहचान",

        title: {
          firstLine: "फसल को पढ़ें",
          secondLine: "इससे पहले कि वह आपको पढ़े।",
        },

        description:
          "अपनी फसल चुनें, पत्ते की तस्वीर अपलोड करें, और तुरंत पूरी खेत रिपोर्ट पाएँ — रोग का नाम, विश्वास स्तर और आगे क्या करना है। यह वेबसाइट चार कृषि-तकनीक छात्रों द्वारा मक्का, चावल, बैंगन और अन्य फसलों के किसानों के लिए बनाई गई है।",

        buttons: {
          upload: "तस्वीर अपलोड करें",
          learnMore: "और जानें",
        },

        statistics: {
          leavesScanned: {
            value: 42800,
            suffix: "+",
            text: "पत्तों की जाँच",
          },

          modelConfidence: {
            value: 99.61,
            decimals: 2,
            suffix: "%",
            text: "औसत मॉडल विश्वास",
          },

          diseasesCatalogued: {
            value: 118,
            text: "रोग सूचीबद्ध",
          },
        },

        imageAlt: "मक्के की फसल",
      },

      whyAgriSense: {
        eyebrow: "एग्रीसेंस क्यों",

        heading:
          "जो एक कृषि विशेषज्ञ जाँचता है, वह अब आपकी जेब में",

        cards: [
          {
            icon: "fa-bolt",
            title: "तुरंत खेत की रिपोर्ट",
            description:
              "फसल चुनें, तस्वीर अपलोड करें और कुछ ही सेकंड में व्यवस्थित रिपोर्ट प्राप्त करें — रोग का नाम, विश्वास स्तर, रोकथाम और कीटनाशक सुझाव एक ही कार्ड में।",
          },

          {
            icon: "fa-seedling",
            title: "मक्का, चावल और अधिक फसलें",
            description:
              "हमारे मॉडल फिलहाल मक्का और चावल के लिए प्रशिक्षित हैं, और बैंगन सहित अन्य फसलों को जल्द ही जोड़ा जा रहा है।",
          },

          {
            icon: "fa-chart-line",
            title: "हर जाँच को ट्रैक करें",
            description:
              "हर अपलोड आपके डैशबोर्ड में सुरक्षित रहता है, जिससे आप रोग के पैटर्न देख सकते हैं और किसी भी रिपोर्ट को PDF के रूप में सेव कर सकते हैं।",
          },
        ],
      },

      howItWorks: {
        eyebrow: "यह कैसे काम करता है?",

        heading: "तीन चरण, एक पूरी खेत रिपोर्ट।",

        steps: [
          {
            stepText: "01 / चुनें और अपलोड करें",
            title: "फसल चुनें, फिर पत्ते की तस्वीर अपलोड करें",
            description:
              "ड्रॉपडाउन से फसल का प्रकार चुनें, फिर तस्वीर ड्रैग करें या Detection पेज पर सीधे अपने फोन के कैमरे का उपयोग करें। JPG, PNG या WEBP फॉर्मेट उपलब्ध हैं।",
          },

          {
            stepText: "02 / विश्लेषण",
            title: "Analyze पर क्लिक करें और मॉडल को काम करने दें",
            description:
              "पत्ते के पैटर्न, रंग में बदलाव और घाव के आकार की तुलना उस फसल के लिए प्रशिक्षित हमारे रोग डेटाबेस से की जाती है।",
          },

          {
            stepText: "03 / परिणाम",
            title: "पूरी खेत रिपोर्ट प्राप्त करें और सेव करें",
            description:
              "रोग का नाम, विश्वास स्तर, रोकथाम, कीटनाशक सुझाव और देसी खेत सुझाव — सब कुछ एक ही कार्ड में, जिसे आप PDF के रूप में सेव कर सकते हैं।",
          },
        ],
      },

      benefits: {
        eyebrow: "फायदे",

        heading:
          "सिर्फ प्रयोगशाला के लिए नहीं, खेत में काम करने वाले व्यक्ति के लिए बनाया गया।",

        cards: [
          {
            icon: "fa-clock",
            title: "जल्दी पहचानें",
            description:
              "रोग को एक पत्ते तक सीमित रहते हुए पहचानें, पूरे खेत में फैलने से पहले।",
          },

          {
            icon: "fa-leaf",
            title: "रोकथाम और कीटनाशक, एक साथ",
            description:
              "हर रिपोर्ट में उस रोग के लिए व्यावहारिक रोकथाम के साथ सही रासायनिक या जैविक उपचार भी दिया जाता है।",
          },

          {
            icon: "fa-language",
            title: "कई भाषाओं में उपलब्ध",
            description:
              "फिलहाल अंग्रेज़ी और हिंदी में उपलब्ध है, जल्द ही और भी क्षेत्रीय भाषाएँ जोड़ी जाएँगी ताकि हर किसान अपनी रिपोर्ट पढ़ सके।",
          },
        ],

        imageAlt: "फसल का खेत",
      },

      faq: {
        eyebrow: "त्वरित उत्तर",

        heading: "अक्सर पूछे जाने वाले प्रश्न।",

        questions: [
          "क्या AgriSense का उपयोग मुफ्त है?",
          "कौन-कौन सी फसलें समर्थित हैं?",
          "AgriSense किन भाषाओं में उपलब्ध है?",
        ],

        answers: [
          "मुख्य रोग पहचान सुविधा व्यक्तिगत किसानों के लिए मुफ्त है। सहकारी संस्थाएँ और कृषि व्यवसाय भुगतान योजना के माध्यम से बड़ी संख्या में तस्वीरों की जाँच कर सकते हैं।",

          "फिलहाल AgriSense मक्का और चावल में रोगों की पहचान करता है, और बैंगन सहित अन्य फसलों को हमारी मॉडल लाइब्रेरी बढ़ने के साथ जोड़ा जा रहा है। पूरी सूची Crop Information पेज पर देखें।",

          "AgriSense फिलहाल अंग्रेज़ी और हिंदी में उपलब्ध है। हम एक छात्र-निर्मित प्रोजेक्ट हैं और और अधिक क्षेत्रीय भाषाएँ जोड़ने पर सक्रिय रूप से काम कर रहे हैं।",
        ],

        viewAll: "सभी प्रश्न देखें",
      },
    },

    about: {
      story: {
        eyebrow: "हमारी कहानी",

        title: {
          firstLine: "शुरुआत एक कॉलेज प्रोजेक्ट से हुई,",
          secondLine: "किसी बोर्डरूम प्रेजेंटेशन से नहीं।",
        },

        description:
          "AgriSense की शुरुआत चार छात्रों के प्रोजेक्ट के रूप में हुई, जिन्होंने बार-बार किसानों से एक ही बात सुनी — देर से पहचाना गया रोग पूरे सीज़न की फसल बर्बाद कर देता है। हमने ऐसा मॉडल बनाने का फैसला किया जो रोग को जल्दी पहचान सके, उसे स्पष्ट रूप से समझा सके और यह बताए कि आगे क्या करना है — वह भी उस भाषा में जो किसान वास्तव में बोलते हैं।",

        imageAlt: "AgriSense की कहानी",
      },

      values: [
        {
          icon: "fa-bullseye",
          title: "हमारा मिशन",
          description:
            "हर किसान के हाथ में एक सटीक, आसानी से समझ में आने वाला निदान और स्पष्ट रोकथाम योजना देकर रोग से होने वाले फसल नुकसान को कम करना।",
        },

        {
          icon: "fa-binoculars",
          title: "हमारा विज़न",
          description:
            "ऐसा भविष्य जहाँ रोग पहचान, रोकथाम और कीटनाशक सुझाव हर क्षेत्रीय भाषा में और हर प्रमुख फसल के लिए उपलब्ध हों।",
        },

        {
          icon: "fa-hand-holding-heart",
          title: "हमारे मूल्य",
          description:
            "प्रयोगशाला में परिपूर्ण होने से अधिक महत्वपूर्ण खेत में उपयोगी होना है। हम ऐसी रिपोर्ट देना पसंद करते हैं जिस पर किसान आज ही अमल कर सके, न कि केवल डेमो में प्रभावशाली दिखने वाला मॉडल।",
        },
      ],

      team: {
        eyebrow: "हमारी टीम",

        heading:
          "चार छात्र, जो सिर्फ क्लासरूम के लिए नहीं बल्कि खेत के लिए बना रहे हैं।",

        members: [
          {
            name: "Karanveer Singh Harika",
            role: "सह-संस्थापक, ML एवं मॉडल ट्रेनिंग",
            imageAlt: "Karanveer Singh Harika",
          },

          {
            name: "Anmol Singh",
            role: "सह-संस्थापक, फ्रंटएंड एवं प्रोडक्ट",
            imageAlt: "Anmol Singh",
          },

          {
            name: "Rohan Kumar Prajesh",
            role: "सह-संस्थापक, बैकएंड एवं इन्फ्रास्ट्रक्चर",
            imageAlt: "Rohan Kumar Prajesh",
          },

          {
            name: "Gaurav Saini",
            role: "सह-संस्थापक, रिसर्च एवं कृषि सामग्री",
            imageAlt: "Gaurav Saini",
          },
        ],
      },
    },

    detection: {
      header: {
        eyebrow: "पत्ते की जाँच करें",

        heading:
          "फसल चुनें, तस्वीर अपलोड करें, खेत की रिपोर्ट प्राप्त करें।",

        description:
          "अपनी फसल का प्रकार चुनें, पत्ते की तस्वीर अपलोड करें, Analyze पर क्लिक करें, और हमारा AI मॉडल रोग की पहचान कर उसका उपचार बताएगा।",
      },

      cropSelection: {
        label: "फसल चुनें",

        placeholder: "फसल का प्रकार चुनें",

        maize: "मक्का",

        rice: "चावल",

        helperText:
          "तस्वीरों का विश्लेषण करने से पहले फसल का प्रकार चुनें। बैंगन सहित और फसलें जल्द ही जोड़ी जा रही हैं।",
      },

      tips: {
        title: "बेहतर जाँच के लिए सुझाव",

        items: [
          "सादे बैकग्राउंड के सामने एक ही पत्ते की तस्वीर लें।",
          "प्राकृतिक रोशनी का उपयोग करें — तेज फ्लैश से बचें।",
          "फ्रेम में पत्ते को बड़ा रखें और प्रभावित हिस्से के करीब से तस्वीर लें।",
          "यदि संभव हो तो स्वस्थ और प्रभावित दोनों हिस्सों को तस्वीर में शामिल करें।",
        ],
      },
    },

    profile: {
      role: "AgriSense उपयोगकर्ता",

      buttons: {
        resetPassword: "पासवर्ड बदलें",
        editProfile: "प्रोफ़ाइल संपादित करें",
      },

      details: {
        firstName: "पहला नाम",
        lastName: "अंतिम नाम",
        email: "ईमेल",
        selectedTheme: "चयनित थीम",
      },

      stats: {
        totalScans: "कुल जाँच",
      },

      user: {
        firstName: "Anmol",
        lastName: "Singh",
        email: "anmol@gmail.com",
        theme: "डार्क",
        totalScans: 152,
      },

      images: {
        profileAlt: "उपयोगकर्ता की प्रोफ़ाइल तस्वीर",
        coverAlt: "प्रोफ़ाइल कवर तस्वीर",
      },
    },

    contact: {
      header: {
        eyebrow: "संपर्क करें",
        heading: "सवाल, सुझाव, या अगली फसल जो हमें जोड़नी चाहिए — हम हर संदेश पढ़ते हैं।",
      },

      form: {
        title: "संदेश भेजें",

        fields: {
          name: {
            label: "नाम",
          },

          email: {
            label: "ईमेल",
            description: "हम इसी पते पर आपको अपडेट भेजेंगे।",
          },

          subject: {
            label: "विषय",
          },

          message: {
            label: "संदेश",
          },
        },

        button: "संदेश भेजें",
      },

      information: {
        office: {
          title: "कार्यालय",
          description:
            "प्लॉट 12, एग्रीटेक पार्क, पटियाला, पंजाब 147001, भारत",
        },

        phone: {
          title: "फोन",
          description: "+91 98765 43210",
        },

        email: {
          title: "ईमेल",
          description: "hello@agrisense.example",
        },
      },
    },

    navbar: {
      navigation: {
        home: "होम",
        detection: "जाँच",
        about: "हमारे बारे में",
        contact: "संपर्क करें",
      },

      actions: {
        signUp: "साइन अप",
        language: "भाषा बदलें",
      },

      account: {
        title: "मेरा अकाउंट",
        profile: "प्रोफ़ाइल",
        history: "जाँच इतिहास",
        signOut: "साइन आउट",
      },

      language: {
        english: "EN",
        hindi: "हि",
      },

      images: {
        logoAlt: "एग्रीसेंस लोगो",
        profileAlt: "उपयोगकर्ता की प्रोफ़ाइल तस्वीर",
      },
    },

    footer: {
      cta: {
        heading: "क्या आपके पत्ते में कुछ गड़बड़ दिख रही है?",
        description:
          "अपनी फसल चुनें और एक मिनट से भी कम समय में अपना पहला स्कैन करें, या दूसरी राय के लिए हमारी टीम से संपर्क करें।",
        scanButton: "स्कैन शुरू करें",
        contactButton: "संपर्क करें",
      },

      brand: {
        description:
          "एक छात्र-निर्मित, खेत-रिपोर्ट शैली का AI सहायक जो आपकी मक्का, चावल और बैंगन की तस्वीरों में रोग की पहचान करता है, ताकि आप उसके फैलने से पहले समस्या को पकड़ें और सही उपचार जानें।",
      },

      explore: {
        title: "जानें",
        diseaseDetection: "रोग पहचान",
        diseaseLibrary: "रोग लाइब्रेरी",
        cropInformation: "फसल जानकारी",
        dashboard: "डैशबोर्ड",
      },

      company: {
        title: "कंपनी",
        about: "हमारे बारे में",
        faq: "अक्सर पूछे जाने वाले प्रश्न",
        contact: "संपर्क करें",
        howItWorks: "यह कैसे काम करता है?",
      },

      bottom: {
        copyright: "© 2026 AgriSense Labs. सर्वाधिकार सुरक्षित।",
        disclaimer: "छात्र प्रोजेक्ट — केवल शैक्षिक और खेत-मार्गदर्शन उद्देश्यों के लिए।",
      },

      images: {
        logoAlt: "एग्रीसेंस लोगो",
      },
    },

    // =====================================================
    // RESULTS - HINDI
    // =====================================================

    results: {
      noResults: {
        title: "कोई परिणाम उपलब्ध नहीं है",
        button: "तस्वीर स्कैन करें",
      },

      header: {
        scanAnother: "दूसरी तस्वीर स्कैन करें",
        maize: "मक्का",
        rice: "चावल",
        reportTitle: "फसल रिपोर्ट",
        description:
          "आपकी अपलोड की गई पत्तियों की विस्तृत AI जाँच — रोग की पहचान, विश्वास स्तर, रोकथाम, कीटनाशक सुझाव और व्यावहारिक खेत संबंधी सुझाव।",
      },

      prediction: "भविष्यवाणी",

      confidence: {
        title: "मॉडल का विश्वास स्तर",
        high: "उच्च विश्वास",
        moderate: "मध्यम विश्वास",
        low: "कम विश्वास",
      },

      sections: {
        overview: "रोग का विवरण",
        prevention: "अनुशंसित रोकथाम",
        pesticides: "रासायनिक / कीटनाशक प्रबंधन",
        desiTips: "पारंपरिक एवं व्यावहारिक खेत सुझाव",
        immediateActions: "अभी क्या करें",
        monitoring: "निगरानी चेकलिस्ट",
        disclaimer: "महत्वपूर्ण सुरक्षा सूचना",
      },

      diseaseNames: {
        "Abiotic Disease": "अजैविक रोग",
        Curvularia: "कर्वुलैरिया",
        Healthy: "स्वस्थ",
        Helminthosporiosis: "हेल्मिन्थोस्पोरियोसिस",
        Rust: "रस्ट / जंग रोग",
        Stripe: "धारी रोग",
        Virosis: "विषाणु रोग",

        "Bacterial Leaf Blight": "जीवाणु पत्ती झुलसा रोग",
        "Brown Spot": "भूरा धब्बा रोग",
        "Healthy Rice Leaf": "स्वस्थ चावल की पत्ती",
        "Leaf Blast": "पत्ती झुलसा / ब्लास्ट रोग",
        "Leaf Scald": "पत्ती स्कैल्ड रोग",
        "Sheath Blight": "शीथ ब्लाइट / तना आवरण झुलसा रोग",
      },

      confidenceText: {
        high:
          "मॉडल ने इस भविष्यवाणी के लिए अपेक्षाकृत उच्च विश्वास दिखाया है। फिर भी बड़े उपचार निर्णय लेने से पहले खेत में लक्षणों की जाँच करें।",

        moderate:
          "मॉडल का विश्वास मध्यम है। दिखाई देने वाले लक्षणों की तुलना करें और आवश्यकता होने पर कृषि विशेषज्ञ से पुष्टि लें।",

        low:
          "मॉडल का विश्वास कम है। केवल इस भविष्यवाणी के आधार पर उपचार न करें। पौधे की अच्छी तरह जाँच करें और आवश्यकता होने पर कृषि विशेषज्ञ से संपर्क करें।",
      },

      prevention: {
        title: "अनुशंसित रोकथाम",

        fallback: [
          "पत्तियों के रंग, धब्बे, घाव, मुरझाने या असामान्य वृद्धि के लिए फसल की नियमित निगरानी करें।",
          "गंभीर रूप से प्रभावित पौधों के हिस्सों को हटाकर स्वस्थ पौधों से दूर ले जाएँ।",
          "खेत की अच्छी स्वच्छता बनाए रखें और सिंचाई नालियों को साफ रखें।",
          "अत्यधिक नमी, बहुत घनी रोपाई और लंबे समय तक पत्तियों के गीले रहने से बचें।",
          "स्वस्थ, रोग-मुक्त रोपण सामग्री का उपयोग करें और जहाँ संभव हो फसल चक्र अपनाएँ।",
          "स्थानीय कृषि विशेषज्ञ द्वारा सुझाए गए रोग-प्रबंधन उपायों का पालन करें और पुष्टि के लिए अपने नज़दीकी KVK से संपर्क करें।",
        ],

        diseases: {
          "Abiotic Disease": [
            "मिट्टी में उचित और लगातार नमी बनाए रखें — जलभराव और सूखा दोनों से बचें।",
            "अत्यधिक नाइट्रोजन और अनावश्यक उर्वरक के उपयोग से बचें।",
            "मिट्टी परीक्षण के आधार पर नाइट्रोजन, फॉस्फोरस, पोटेशियम और सूक्ष्म पोषक तत्वों का संतुलन बनाए रखें।",
            "पोषक तत्वों की कमी की पुष्टि होने के बाद ही उचित सुधार करें।",
            "जलभराव वाले खेत में उचित जल निकासी सुनिश्चित करें।",
            "सूखा, गर्मी, ठंड, लवणता और अन्य पर्यावरणीय तनावों की बारीकी से निगरानी करें।",
            "बहुत अधिक घनी फसल से बचें ताकि पोषक तत्वों और रोशनी के लिए अनावश्यक प्रतिस्पर्धा न हो।",
            "पत्तियों के रंग और पौधे की वृद्धि में बदलाव की नियमित जाँच करें।",
          ],

          Curvularia: [
            "गंभीर रूप से संक्रमित पत्तियों को हटाकर स्वस्थ पौधों से दूर नष्ट करें।",
            "सिंचाई का समय सावधानी से तय कर पत्तियों के लंबे समय तक गीले रहने से बचें।",
            "उचित दूरी बनाए रखते हुए पौधों के बीच हवा का पर्याप्त प्रवाह बनाए रखें।",
            "अनावश्यक ऊपर से सिंचाई करने से बचें; जहाँ संभव हो जड़ क्षेत्र में पानी दें।",
            "संक्रमण को अगली फसल तक बढ़ने से रोकने के लिए संक्रमित फसल अवशेषों को हटाएँ।",
            "बहुत घनी रोपाई से बचें जिससे नमी बढ़ती है।",
            "आसपास के पौधों की नियमित निगरानी करें क्योंकि यह रोग संक्रमित सामग्री से फैल सकता है।",
            "यदि संक्रमण गंभीर था, तो कम से कम एक सीज़न के लिए अलग फसल लगाएँ।",
          ],

          Healthy: [
            "फसल की नियमित निगरानी जारी रखें — सप्ताह में कम से कम दो बार खेत में जाएँ।",
            "फसल की अवस्था के अनुसार उचित सिंचाई बनाए रखें।",
            "खेत को खरपतवार से नियंत्रित रखें।",
            "मिट्टी और फसल की आवश्यकता के अनुसार संतुलित उर्वरक का उपयोग करें।",
            "खेत की अच्छी स्वच्छता बनाए रखें और फसल अवशेष समय पर हटाएँ।",
            "अगली फसल के लिए स्वस्थ और गुणवत्तापूर्ण रोपण सामग्री का उपयोग करें।",
            "फसल स्वस्थ दिखने पर भी रोग के शुरुआती लक्षणों की नियमित जाँच करें।",
            "स्वस्थ फसल पर केवल अनुमान के आधार पर अनावश्यक कीटनाशक न डालें।",
          ],

          Helminthosporiosis: [
            "गंभीर रूप से संक्रमित पौधों के हिस्सों को हटाएँ।",
            "विशेषकर रात में पत्तियों पर अत्यधिक नमी से बचें।",
            "पूरे सीज़न खेत की स्वच्छता बनाए रखें।",
            "कटाई के बाद संक्रमित अवशेषों को हटाएँ।",
            "प्रमाणित या रोग-मुक्त बीज / रोपण सामग्री का उपयोग करें।",
            "हवा के प्रवाह को सीमित करने वाली अत्यधिक घनी फसल से बचें।",
            "विशेष रूप से पोटेशियम सहित संतुलित पोषण बनाए रखें।",
            "पत्तियों पर फैलते हुए घावों की नियमित निगरानी करें।",
          ],

          Rust: [
            "विशेषकर निचली पत्तियों पर नए रस्ट लक्षणों के लिए नियमित निगरानी करें।",
            "जहाँ संभव हो, अधिक प्रभावित पत्तियों को हटाएँ।",
            "खेत की अच्छी स्वच्छता बनाए रखें और स्वयं उग आए पौधों को नष्ट करें।",
            "लंबे समय तक पत्तियों के गीले रहने और अत्यधिक नमी से बचें।",
            "पौधों के बीच पर्याप्त दूरी और हवा का प्रवाह रखें।",
            "विशेषकर शाम के समय अनावश्यक ऊपर से सिंचाई से बचें।",
            "जहाँ उपलब्ध हो, रोग-रोधी किस्मों का उपयोग करें।",
            "रोग का दबाव अधिक होने पर ही अनुशंसित फफूंदनाशक का उपयोग करें।",
          ],

          Stripe: [
            "गंभीर रूप से प्रभावित पौधों के हिस्सों को हटाएँ।",
            "सीज़न की शुरुआत में ही आसपास के पौधों में समान लक्षणों की निगरानी करें।",
            "खेत की अच्छी स्वच्छता बनाए रखें और जहाँ संभव हो फसल चक्र अपनाएँ।",
            "स्वस्थ, प्रमाणित रोपण सामग्री का उपयोग करें।",
            "अत्यधिक नमी और खराब जल निकासी से बचें।",
            "नमी कम करने के लिए उचित पौध दूरी बनाए रखें।",
            "रोग के फैलाव की नियमित जाँच करें।",
            "लक्षण बढ़ने पर स्थानीय कृषि विशेषज्ञ द्वारा सुझाए गए उपाय अपनाएँ।",
          ],

          Virosis: [
            "विश्वसनीय स्रोत से स्वस्थ और रोग-मुक्त रोपण सामग्री का उपयोग करें।",
            "जहाँ aphids, whiteflies या अन्य कीट वायरस फैलाने के लिए जाने जाते हैं, वहाँ उनका प्रबंधन करें।",
            "गंभीर रूप से संक्रमित पौधों को जहाँ संभव हो हटाकर उचित तरीके से नष्ट करें।",
            "खेत और आसपास के खरपतवारों को नियंत्रित रखें क्योंकि वे वायरस या उसके वाहक कीटों को आश्रय दे सकते हैं।",
            "संक्रमित पौध सामग्री को स्वस्थ पौधों के बीच अनावश्यक रूप से न ले जाएँ।",
            "जहाँ उपलब्ध हो, वायरस-रोधी या सहनशील किस्मों का उपयोग करें।",
            "मोज़ेक पैटर्न, पत्ती मुड़ना, पीलापन, पौधे का बौनापन या असामान्य वृद्धि जैसे लक्षणों की नियमित निगरानी करें।",
            "खेत की अच्छी स्वच्छता बनाए रखें और स्वयं उग आए ऐसे पौधों को हटाएँ जो संक्रमण का स्रोत बन सकते हैं।",
          ],

          "Bacterial Leaf Blight": [
            "स्वस्थ और रोग-मुक्त बीज या रोपण सामग्री का उपयोग करें।",
            "अत्यधिक नाइट्रोजन उर्वरक से बचें।",
            "खेत में उचित जल निकासी बनाए रखें और गहरे जमे पानी से बचें।",
            "लक्षण दिखाई देने पर अनावश्यक रूप से पानी जमा न रखें।",
            "कटाई के बाद संक्रमित फसल अवशेषों को हटाएँ या उचित तरीके से प्रबंधित करें।",
            "गीले संक्रमित खेत में अनावश्यक आवाजाही से बचें, इससे जीवाणु फैल सकते हैं।",
            "जहाँ उपलब्ध हो, रोग-रोधी चावल की किस्मों का उपयोग करें।",
            "पत्तियों पर पानी जैसे धब्बे, पीलेपन या फैलते घावों की निगरानी करें।",
          ],

          "Brown Spot": [
            "जहाँ अनुशंसित हो, उपचारित स्वस्थ और रोग-मुक्त बीजों का उपयोग करें।",
            "नाइट्रोजन और पोटेशियम सहित पर्याप्त पोषण बनाए रखें।",
            "विशेषकर पोटेशियम की पुष्टि की गई कमी को दूर करें।",
            "लंबे समय तक सूखे और पौधे के तनाव से बचें।",
            "उचित और लगातार सिंचाई बनाए रखें।",
            "कटाई के बाद संक्रमित फसल अवशेषों को प्रबंधित करें।",
            "अत्यधिक नाइट्रोजन से बचें।",
            "पत्तियों और अनाज पर बढ़ते भूरे धब्बों की नियमित निगरानी करें।",
          ],

          "Healthy Rice Leaf": [
            "पूरे सीज़न चावल की फसल की नियमित निगरानी जारी रखें।",
            "पूरे मौसम में संतुलित सिंचाई बनाए रखें।",
            "मिट्टी और फसल की आवश्यकता के अनुसार उर्वरक दें।",
            "प्रतिस्पर्धा और नमी कम करने के लिए खरपतवार को नियंत्रित रखें।",
            "खेत की अच्छी स्वच्छता बनाए रखें।",
            "स्वस्थ और गुणवत्तापूर्ण रोपण सामग्री का उपयोग करें।",
            "पत्तियों में रंग परिवर्तन, धब्बे या घावों की जाँच करें।",
            "फसल स्वस्थ दिखने पर भी निवारक प्रबंधन जारी रखें।",
          ],

          "Leaf Blast": [
            "जहाँ उपलब्ध हो, ब्लास्ट-रोधी चावल की किस्मों का उपयोग करें।",
            "विशेषकर देर से दी जाने वाली अतिरिक्त खुराक में अत्यधिक नाइट्रोजन उर्वरक से बचें।",
            "पर्याप्त पोटेशियम सहित संतुलित पोषण बनाए रखें।",
            "बहुत घनी रोपाई से बचें।",
            "उचित सिंचाई बनाए रखें और पानी की गंभीर कमी से बचें।",
            "संक्रमित फसल अवशेषों को उचित तरीके से प्रबंधित करें।",
            "पत्तियों पर धुरी या हीरे जैसे आकार के घावों की निगरानी करें।",
            "रोग का दबाव बढ़ने पर अनुशंसित फफूंदनाशक का उपयोग करें।",
          ],

          "Leaf Scald": [
            "स्वस्थ और रोग-मुक्त रोपण सामग्री का उपयोग करें।",
            "संतुलित नाइट्रोजन उर्वरक का उपयोग करें।",
            "अत्यधिक नाइट्रोजन से बचें।",
            "खेत की उचित स्वच्छता बनाए रखें।",
            "संक्रमित फसल अवशेषों को हटाएँ या उचित तरीके से प्रबंधित करें।",
            "अत्यधिक सिंचाई से होने वाली पत्ती नमी से बचें।",
            "उचित पौध दूरी से हवा का प्रवाह बढ़ाएँ।",
            "स्कैल्ड जैसे फैलते घावों की नियमित निगरानी करें।",
          ],

          "Sheath Blight": [
            "अत्यधिक नाइट्रोजन उर्वरक से बचें।",
            "घनत्व कम करने के लिए उचित पौध दूरी बनाए रखें।",
            "फसल के अंदर हवा का प्रवाह बेहतर रखें।",
            "खेत में उचित पानी की गहराई और जल निकासी बनाए रखें।",
            "कटाई के बाद संक्रमित पौध अवशेषों को हटाएँ या उचित तरीके से प्रबंधित करें।",
            "खरपतवार नियंत्रित करें जो घनी फसल छतरी बनाने में योगदान दे सकते हैं।",
            "निचली पत्ती की म्यान की नियमित जाँच करें, क्योंकि लक्षण वहीं से शुरू होते हैं।",
            "रोग का दबाव अधिक होने पर अनुशंसित फफूंदनाशक का उपयोग करें।",
          ],
        },
      },

      pesticides: {
        title: "रासायनिक / कीटनाशक प्रबंधन",

        subtitle:
          "केवल उस फसल और रोग के लिए वर्तमान में पंजीकृत तथा अनुशंसित उत्पाद का उपयोग करें, और हमेशा वर्तमान उत्पाद लेबल का पालन करें।",

        safety: [
          "उपयोग से पहले हमेशा वर्तमान उत्पाद लेबल पढ़ें और उसी के अनुसार उपयोग करें।",
          "लेबल पर दिए गए डोज, पानी की मात्रा, प्रतीक्षा अवधि और उपयोग की विधि का पालन करें।",
          "बिना विशेषज्ञ सलाह के अलग-अलग कीटनाशकों को आपस में न मिलाएँ।",
          "लेबल के अनुसार दस्ताने, सुरक्षात्मक कपड़े, आँखों की सुरक्षा और मास्क/रेस्पिरेटर पहनें।",
          "तेज हवा, बारिश या प्रतिकूल मौसम के दौरान छिड़काव न करें।",
          "ताज़ा छिड़काव किए गए क्षेत्र से लोगों, पशुओं, खाद्य पदार्थों और जल स्रोतों को दूर रखें।",
          "फसल की कटाई या बिक्री से पहले उत्पाद की निर्धारित प्रतीक्षा अवधि का पालन करें।",
          "प्रतिरोध विकसित होने से बचाने के लिए जहाँ उचित हो, फफूंदनाशक के प्रकार बदलते रहें।",
          "गंभीर रोग में उपचार से पहले स्थानीय KVK, कृषि विश्वविद्यालय या कृषि विभाग से सलाह लें।",
        ],

        diseases: {
          "Abiotic Disease": {
            activeIngredients: [
              "आमतौर पर किसी फफूंदनाशक या कीटनाशक की आवश्यकता नहीं होती, क्योंकि अजैविक समस्याएँ किसी रोगजनक के बजाय पर्यावरणीय या पोषण संबंधी तनाव के कारण होती हैं।",
            ],
            approach:
              "पानी, पोषक तत्व, लवणता, गर्मी, ठंड, जलभराव या उर्वरक से संबंधित मूल कारण को ठीक करें। फफूंदनाशक छिड़कने से अजैविक समस्या ठीक नहीं होगी।",
          },

          Curvularia: {
            activeIngredients: [
              "Mancozeb आधारित फफूंदनाशक",
              "Propiconazole आधारित फफूंदनाशक",
              "Tebuconazole आधारित फफूंदनाशक",
            ],
            approach:
              "उत्पाद का चुनाव फसल, रोग की पुष्टि, स्थानीय पंजीकरण और वर्तमान लेबल के अनुसार करें। प्रतिरोध से बचने के लिए एक ही प्रकार के फफूंदनाशक का बार-बार उपयोग न करें।",
          },

          Healthy: {
            activeIngredients: [
              "स्वस्थ पौधे के लिए केवल AI भविष्यवाणी के आधार पर कोई कीटनाशक आवश्यक नहीं है।",
            ],
            approach:
              "बिना किसी वास्तविक रोग या कीट समस्या के निवारक छिड़काव से बचें — इससे पैसा बर्बाद होता है और लाभकारी कीट प्रभावित हो सकते हैं।",
          },

          Helminthosporiosis: {
            activeIngredients: [
              "Mancozeb आधारित फफूंदनाशक",
              "Propiconazole आधारित फफूंदनाशक",
              "Tebuconazole आधारित फफूंदनाशक",
            ],
            approach:
              "रोग का दबाव अधिक होने पर ही स्थानीय रूप से पंजीकृत उत्पाद का वर्तमान लेबल के अनुसार उपयोग करें।",
          },

          Rust: {
            activeIngredients: [
              "Propiconazole आधारित फफूंदनाशक",
              "Tebuconazole आधारित फफूंदनाशक",
              "स्थानीय रूप से पंजीकृत रस्ट-प्रबंधन फफूंदनाशक",
            ],
            approach:
              "लक्षणों की पुष्टि होते ही उपचार शुरू करें और समय व मात्रा के लिए स्थानीय कृषि सलाह का पालन करें।",
          },

          Stripe: {
            activeIngredients: [
              "पुष्टि के बाद फसल-विशिष्ट पंजीकृत फफूंदनाशक",
            ],
            approach:
              "चूँकि 'Stripe' अलग-अलग फसलों में अलग रोगों को संदर्भित कर सकता है, रासायनिक उपचार चुनने से पहले किसी विशेषज्ञ से रोग की पुष्टि करें।",
          },

          Virosis: {
            activeIngredients: [
              "कोई भी कीटनाशक सीधे पौधे के वायरस को ठीक नहीं करता।",
              "यदि aphids, whiteflies या अन्य वाहक कीटों की पुष्टि हो, तो स्थानीय रूप से पंजीकृत उनके नियंत्रण के उत्पादों का उपयोग किया जा सकता है।",
            ],
            approach:
              "वायरस के फैलाव को रोकने पर ध्यान दें। पुष्टि किए गए वाहक कीटों का प्रबंधन करें, गंभीर रूप से संक्रमित पौधों को हटाएँ, खरपतवार नियंत्रित रखें और जहाँ उपलब्ध हो वायरस-रोधी किस्मों का उपयोग करें। वायरल रोग को ठीक करने के लिए फफूंदनाशक पर निर्भर न रहें।",
          },

          "Bacterial Leaf Blight": {
            activeIngredients: [
              "जहाँ वर्तमान में पंजीकृत/अनुशंसित हो वहाँ copper-based उत्पाद",
              "स्थानीय रूप से अनुशंसित bacterial disease-management उत्पाद",
            ],
            approach:
              "जल प्रबंधन, संतुलित नाइट्रोजन, स्वच्छता और रोग-रोधी किस्में सबसे महत्वपूर्ण उपाय हैं। Antibiotic उत्पादों का उपयोग केवल वर्तमान स्थानीय कृषि सलाह और वैध पंजीकरण के अनुसार करें।",
          },

          "Brown Spot": {
            activeIngredients: [
              "Mancozeb आधारित फफूंदनाशक",
              "Propiconazole आधारित फफूंदनाशक",
              "स्थानीय रूप से पंजीकृत Brown Spot फफूंदनाशक",
            ],
            approach:
              "पहले पोषक तत्वों के तनाव को ठीक करें, फिर रोग का दबाव अधिक होने पर पंजीकृत फफूंदनाशक का उपयोग करें।",
          },

          "Healthy Rice Leaf": {
            activeIngredients: [
              "स्वस्थ चावल की पत्ती के लिए केवल AI परिणाम के आधार पर कीटनाशक आवश्यक नहीं है।",
            ],
            approach:
              "नियमित निगरानी जारी रखें और वास्तविक समस्या की पुष्टि होने पर ही कीटनाशक का उपयोग करें।",
          },

          "Leaf Blast": {
            activeIngredients: [
              "Tricyclazole आधारित Blast फफूंदनाशक जहाँ वर्तमान में पंजीकृत हो",
              "Tebuconazole आधारित फफूंदनाशक जहाँ स्थानीय रूप से अनुशंसित हो",
              "अन्य स्थानीय रूप से पंजीकृत Blast-management उत्पाद",
            ],
            approach:
              "वर्तमान लेबल और स्थानीय कृषि सलाह के अनुसार उपयोग करें। अत्यधिक नाइट्रोजन से बचें और रोग की बारीकी से निगरानी करें।",
          },

          "Leaf Scald": {
            activeIngredients: [
              "चावल के Leaf Scald के लिए स्थानीय रूप से पंजीकृत फफूंदनाशक",
            ],
            approach:
              "नियमित छिड़काव के बजाय स्वच्छता, संतुलित पोषण, नमी प्रबंधन और रोग निगरानी को प्राथमिकता दें।",
          },

          "Sheath Blight": {
            activeIngredients: [
              "Hexaconazole आधारित फफूंदनाशक",
              "Propiconazole आधारित फफूंदनाशक",
              "Validamycin आधारित फफूंदनाशक",
            ],
            approach:
              "कृषि सलाहों में उपयुक्त परिस्थितियों में hexaconazole तथा validamycin/propiconazole आधारित प्रबंधन का उल्लेख मिलता है। वर्तमान स्थानीय लेबल और सलाह का पालन करें।",
          },
        },
      },

      desiTips: {
        title: "पारंपरिक एवं व्यावहारिक खेत सुझाव",

        general: [
          "गंभीर रूप से संक्रमित पत्तियों को खेत में छोड़ने के बजाय हटाकर उचित तरीके से नष्ट करें।",
          "खेत की मेड़ और सिंचाई नालियों को साफ रखें।",
          "रोग फैलने पर अनावश्यक सिंचाई से बचें, विशेषकर जब रोग नमी से बढ़ता हो।",
          "बीमार और स्वस्थ हिस्सों के बीच जाते समय खेती के औजार साफ करें।",
          "बहुत अधिक रोगग्रस्त पौधों से अगली फसल के लिए बीज न बचाएँ।",
          "अच्छी तरह सड़ी हुई जैविक खाद का उपयोग करें और केवल एक उर्वरक पर निर्भर रहने के बजाय संतुलित पोषण बनाए रखें।",
          "कुछ कीट समस्याओं में neem-based preparations सहायक हो सकते हैं, लेकिन उन्हें fungal या bacterial disease का निश्चित इलाज न समझें।",
          "देशी उपायों को वैज्ञानिक रोग-प्रबंधन का विकल्प नहीं बल्कि सहायक उपाय समझें।",
        ],

        diseases: {
          "Abiotic Disease": [
            "देखें कि समस्या सिंचाई, जल निकासी या उर्वरक डालने के स्थानों के अनुसार दिखाई दे रही है या नहीं।",
            "यदि उर्वरक डालने के बाद पत्तियाँ झुलसी दिखें तो कारण समझे बिना अतिरिक्त उर्वरक न डालें।",
            "मिट्टी की गुणवत्ता सुधारने के लिए अच्छी तरह सड़ी हुई जैविक खाद का उपयोग करें।",
          ],

          Curvularia: [
            "बहुत अधिक संक्रमित पत्तियों को हटाएँ और यदि खाद बनाने की प्रक्रिया रोगजनकों को नष्ट नहीं कर सकती तो उन्हें कंपोस्ट न करें।",
            "अनावश्यक रूप से घनी वनस्पति से बचकर हवा का प्रवाह बढ़ाएँ।",
            "जहाँ संभव हो सुबह सिंचाई करें ताकि रात होने से पहले पत्तियाँ सूख सकें।",
          ],

          Healthy: [
            "केवल पड़ोसी खेत में रोग होने के कारण अपनी स्वस्थ फसल पर दवा न छिड़कें।",
            "नियमित रूप से खेत में चलकर पुरानी और नई दोनों पत्तियों की अलग-अलग जाँच करें।",
            "रोग दिखने की तारीख, सिंचाई, उर्वरक और मौसम का छोटा रिकॉर्ड रखें।",
          ],

          Helminthosporiosis: [
            "छोटे खेत में गंभीर रूप से संक्रमित पत्तियों को हटाएँ।",
            "फसल की पत्तियों को लगातार गीला न रहने दें।",
            "स्वच्छ बीज का उपयोग करें और भारी संक्रमित फसल से बचाए बीज को बार-बार न बोएँ।",
          ],

          Rust: [
            "सबसे पहले खेत के किनारों की निगरानी करें, क्योंकि रोग स्थानीय क्षेत्रों में दिख सकता है।",
            "छोटे खेत में बहुत प्रभावित पत्तियों को हटाया जा सकता है।",
            "अत्यधिक नाइट्रोजन से बचें जो अधिक हरी-भरी, रोग-प्रवण पत्तियाँ बनाता है।",
          ],

          Stripe: [
            "प्रभावित क्षेत्र को चिह्नित करके देखें कि रोग फैल रहा है या नहीं।",
            "अगली सिंचाई से पहले आसपास के पौधों की जाँच करें।",
            "संक्रमित पौध सामग्री को खेत में इधर-उधर न ले जाएँ।",
          ],

          Virosis: [
            "गंभीर रूप से संक्रमित पौधों को जल्दी हटाकर स्वस्थ पौधों से दूर रखें।",
            "खेत के आसपास के खरपतवार नियंत्रित रखें क्योंकि वे वायरस या उसके वाहक कीटों को आश्रय दे सकते हैं।",
            "पत्तियों की निचली सतह पर aphids, whiteflies या अन्य छोटे कीटों की जाँच करें।",
            "बिना साफ किए संक्रमित क्षेत्र से स्वस्थ क्षेत्र में औजार या पौध सामग्री न ले जाएँ।",
            "स्वस्थ पौध और रोग-मुक्त रोपण सामग्री का उपयोग करें।",
            "यह न मानें कि फफूंदनाशक वायरल रोग को ठीक कर देगा।",
          ],

          "Bacterial Leaf Blight": [
            "गीले चावल के खेत में लक्षण दिखाई दें तो जल निकासी की समीक्षा करें और अनावश्यक जमे पानी से बचें।",
            "गीले संक्रमित हिस्से से होकर अनावश्यक रूप से स्वस्थ क्षेत्र में न जाएँ।",
            "पौधे पीले दिखने पर पोषक तत्व की कमी की पुष्टि किए बिना अतिरिक्त यूरिया न डालें।",
            "स्वच्छ बीज और जहाँ उपलब्ध हों रोग-रोधी किस्मों को प्राथमिकता दें।",
          ],

          "Brown Spot": [
            "कम पोषण या सूखे से प्रभावित खेतों पर विशेष ध्यान दें।",
            "लक्षण दिखने के बाद बार-बार सुधार करने के बजाय मिट्टी की उर्वरता पहले से बनाए रखें।",
            "कटाई के बाद भारी संक्रमित अवशेषों को हटाएँ।",
          ],

          "Healthy Rice Leaf": [
            "फसल स्वस्थ दिखने पर भी निगरानी जारी रखें।",
            "स्वच्छ बीज और संतुलित सिंचाई का उपयोग करें।",
            "अनावश्यक फफूंदनाशक का प्रयोग न करें।",
          ],

          "Leaf Blast": [
            "बहुत अधिक नाइट्रोजन से बचें, विशेषकर जब फसल पहले से ही बहुत घनी और हरी हो।",
            "बादल और अधिक नमी वाले मौसम के बाद पत्तियों की विशेष जाँच करें।",
            "संतुलित सिंचाई बनाए रखें और पानी की गंभीर कमी से बचें।",
          ],

          "Leaf Scald": [
            "छोटे खेत में बहुत अधिक प्रभावित पत्तियों को हटाएँ।",
            "उचित पौध दूरी से हवा का प्रवाह बढ़ाएँ।",
            "फसल को लगातार गीला न रखें।",
          ],

          "Sheath Blight": [
            "बहुत घनी रोपाई से बचें।",
            "निचली पत्ती की म्यान में शुरुआती लक्षण देखें, क्योंकि वहाँ उन्हें पहचानना आसान होता है।",
            "फसल छतरी में हवा का प्रवाह बेहतर बनाने के लिए खरपतवार नियंत्रित रखें।",
            "अत्यधिक नाइट्रोजन से बचें।",
          ],
        },
      },

      immediateActions: {
        title: "अभी क्या करें",

        items: [
          "जाँच करें कि अपलोड की गई तस्वीर में पत्ती स्पष्ट दिखाई दे रही है।",
          "AI द्वारा बताए गए रोग की तुलना दिखाई देने वाले लक्षणों से करें।",
          "केवल एक पत्ती के बजाय कई पौधों की जाँच करें।",
          "हाल की सिंचाई, बारिश, उर्वरक और मौसम की स्थिति देखें।",
          "जहाँ संभव हो गंभीर रूप से प्रभावित पौध सामग्री हटाएँ।",
          "खेत की स्वच्छता और हवा का प्रवाह सुधारें।",
          "केवल AI भविष्यवाणी के आधार पर तुरंत कीटनाशक न डालें।",
          "तेजी से फैल रहे रोग में स्थानीय कृषि विशेषज्ञ या KVK से संपर्क करें।",
        ],
      },

      monitoring: {
        title: "निगरानी चेकलिस्ट",

        items: [
          "नई पत्तियों में नए लक्षण देखें।",
          "देखें कि प्रभावित क्षेत्र बढ़ रहा है या नहीं।",
          "आसपास के पौधों की जाँच करें।",
          "निचली पत्तियों और पौधे के आधार की जाँच करें।",
          "हाल की सिंचाई और बारिश की समीक्षा करें।",
          "हाल में दिए गए उर्वरक की समीक्षा करें।",
          "लक्षण पहली बार कब दिखाई दिए, इसकी तारीख लिखें।",
          "लक्षण बदलने पर नई स्पष्ट तस्वीर लेकर दोबारा जाँच करें।",
        ],
      },

      pdf: {
        saveButton: "रिपोर्ट PDF में सेव करें",
        generating: "PDF तैयार हो रही है...",
        generated: "रिपोर्ट सफलतापूर्वक सेव हो गई",
        title: "AgriSense फसल रिपोर्ट",
        crop: "फसल",
        disease: "रोग",
        confidence: "विश्वास स्तर",
        generatedOn: "रिपोर्ट दिनांक",
        overview: "रोग का विवरण",
        prevention: "अनुशंसित रोकथाम",
        pesticides: "रासायनिक / कीटनाशक प्रबंधन",
        desiTips: "पारंपरिक एवं व्यावहारिक खेत सुझाव",
        monitoring: "निगरानी चेकलिस्ट",
        safety: "सुरक्षा सूचना",
      },
    },
  },
};

export default content;