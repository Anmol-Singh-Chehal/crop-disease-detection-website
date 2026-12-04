import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
    LuArrowLeft,
    LuCircleCheck,
    LuLeaf,
    LuShieldCheck,
    LuFlaskConical,
    LuSprout,
    LuClipboardCheck,
    LuDownload,
    LuEye,
    LuInfo
} from "react-icons/lu";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import "../assets/fonts/NotoSansDevanagari-Bold-normal.js";
import "../assets/fonts/NotoSansDevanagari-Regular-normal.js";

import { useLanguage } from "@/components/LanguageContext";
import content from "../../content.js";


export default function Results() {

    const location = useLocation();
    const navigate = useNavigate();

    const { language } = useLanguage();

    const [generatingPDF, setGeneratingPDF] = useState(false);

    const results = location.state?.results || [];
    const cropType = location.state?.cropType || "";

    const t =
        content[language]?.results ||
        content.en.results;

    const isHindi = language === "hi";


    /* =====================================================
       DISEASE NAME
    ===================================================== */

    const getDiseaseName = (disease) => {

        if (!isHindi) {
            return disease;
        }

        return (
            t.diseaseNames?.[disease] ||
            disease
        );
    };


    /* =====================================================
       CONFIDENCE LEVEL
    ===================================================== */

    const getConfidenceLevel = (confidence) => {

        const value = Number(confidence);

        if (value >= 85) {
            return "high";
        }

        if (value >= 60) {
            return "moderate";
        }

        return "low";
    };


    /* =====================================================
       PREVENTION
    ===================================================== */

    const getPrevention = (disease) => {

        return (
            t.prevention?.diseases?.[disease] ||
            t.prevention?.fallback ||
            []
        );
    };


    /* =====================================================
       PESTICIDES
    ===================================================== */

    const getPesticideInfo = (disease) => {

        return (
            t.pesticides?.diseases?.[disease] || {

                activeIngredients: [

                    isHindi
                        ? "स्थानीय रूप से पंजीकृत रोग-विशिष्ट उत्पाद"
                        : "Locally registered disease-specific product"

                ],

                approach:

                    isHindi

                        ? "उपचार से पहले रोग की पुष्टि करें और वर्तमान स्थानीय कृषि सलाह का पालन करें।"

                        : "Confirm the disease before treatment and follow current local agricultural recommendations."

            }
        );
    };


    /* =====================================================
       DESI TIPS
    ===================================================== */

    const getDesiTips = (disease) => {

        return (
            t.desiTips?.diseases?.[disease] ||
            t.desiTips?.general ||
            []
        );
    };


    /* =====================================================
       PDF FONT
    ===================================================== */

    const setPdfFont = (doc, weight = "normal") => {

        if (isHindi) {

            if (weight === "bold") {

                doc.setFont(
                    "NotoSansDevanagari-Bold",
                    "normal"
                );

            } else {

                doc.setFont(
                    "NotoSansDevanagari-Regular",
                    "normal"
                );

            }

        } else {

            doc.setFont(
                "helvetica",
                weight
            );

        }
    };


    /* =====================================================
       FILE -> DATA URL
       
       IMPORTANT:
       This converts the actual File object from the uploader
       into base64 data that jsPDF can embed.
    ===================================================== */

    const fileToDataURL = (file) => {

        return new Promise((resolve, reject) => {

            if (!file) {

                reject(
                    new Error("No image file found")
                );

                return;
            }


            const reader = new FileReader();


            reader.onload = () => {

                const dataUrl = reader.result;


                const img = new Image();


                img.onload = () => {

                    resolve({

                        dataUrl,

                        width:
                            img.naturalWidth ||
                            img.width,

                        height:
                            img.naturalHeight ||
                            img.height,

                        type:
                            file.type || "image/jpeg"

                    });

                };


                img.onerror = () => {

                    reject(
                        new Error(
                            "Unable to load image"
                        )
                    );

                };


                img.src = dataUrl;

            };


            reader.onerror = () => {

                reject(
                    new Error(
                        "Unable to read image file"
                    )
                );

            };


            reader.readAsDataURL(file);

        });

    };


    /* =====================================================
       WRAPPED TEXT
    ===================================================== */

    const addWrappedText = (
        doc,
        text,
        x,
        y,
        maxWidth,
        lineHeight = 5
    ) => {

        const lines =
            doc.splitTextToSize(
                String(text),
                maxWidth
            );

        doc.text(
            lines,
            x,
            y
        );

        return (
            y +
            lines.length *
            lineHeight
        );
    };


    /* =====================================================
       IMAGE FORMAT
    ===================================================== */

    const getImageFormat = (type) => {

        if (!type) {
            return "JPEG";
        }

        if (type.includes("png")) {
            return "PNG";
        }

        if (type.includes("webp")) {

            /*
             * jsPDF support for WEBP can vary depending
             * on browser/version.
             *
             * We convert WEBP through canvas below.
             */
            return "JPEG";
        }

        return "JPEG";
    };


    /* =====================================================
       CONVERT ANY IMAGE TO JPEG
       
       This makes PNG/JPG/WEBP all safe for jsPDF.
    ===================================================== */

    const convertImageToJPEG = (dataUrl) => {

        return new Promise((resolve, reject) => {

            const img = new Image();


            img.onload = () => {

                const canvas =
                    document.createElement("canvas");


                canvas.width =
                    img.naturalWidth ||
                    img.width;

                canvas.height =
                    img.naturalHeight ||
                    img.height;


                const ctx =
                    canvas.getContext("2d");


                if (!ctx) {

                    reject(
                        new Error(
                            "Unable to create canvas"
                        )
                    );

                    return;
                }


                /*
                 * White background.
                 * Important for transparent PNG/WEBP.
                 */

                ctx.fillStyle = "#ffffff";

                ctx.fillRect(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );


                ctx.drawImage(
                    img,
                    0,
                    0
                );


                resolve(
                    canvas.toDataURL(
                        "image/jpeg",
                        0.92
                    )
                );

            };


            img.onerror = () => {

                reject(
                    new Error(
                        "Unable to convert image"
                    )
                );

            };


            img.src = dataUrl;

        });

    };


    /* =====================================================
       SAVE REPORT AS PDF
    ===================================================== */

    const saveReportAsPDF = async (result) => {

        try {

            setGeneratingPDF(true);


            /* =================================================
               DEBUG
            ================================================= */

            console.log(
                "========== PDF IMAGE DEBUG =========="
            );

            console.log(
                "Result:",
                result
            );

            console.log(
                "Result file:",
                result.file
            );

            console.log(
                "Result preview:",
                result.preview
            );

            console.log(
                "File type:",
                result.file?.type
            );

            console.log(
                "File name:",
                result.file?.name
            );


            /* =================================================
               CREATE PDF
            ================================================= */

            const doc = new jsPDF({

                orientation: "portrait",

                unit: "mm",

                format: "a4"

            });


            const pageWidth =
                doc.internal.pageSize.getWidth();

            const pageHeight =
                doc.internal.pageSize.getHeight();

            const margin = 16;

            let y = 18;


            /* =================================================
               HEADER
            ================================================= */

            doc.setFontSize(22);

            setPdfFont(
                doc,
                "bold"
            );

            doc.text(
                "SurkshaKavach",
                margin,
                y
            );

            y += 8;


            doc.setFontSize(15);

            setPdfFont(
                doc,
                "normal"
            );

            doc.text(
                t.pdf.title,
                margin,
                y
            );

            y += 8;


            doc.setFontSize(9);

            doc.setTextColor(
                100,
                100,
                100
            );

            setPdfFont(
                doc,
                "normal"
            );

            doc.text(
                `${t.pdf.generatedOn}: ${new Date().toLocaleString()}`,
                margin,
                y
            );

            doc.setTextColor(
                0,
                0,
                0
            );

            y += 8;


            /* =================================================
               IMAGE
            ================================================= */

            let imageAdded = false;


            try {

                let imageData = null;


                /*
                 * FIRST:
                 * Use the original File object.
                 */

                if (result.file) {

                    console.log(
                        "Reading original File..."
                    );

                    imageData =
                        await fileToDataURL(
                            result.file
                        );

                }


                /*
                 * FALLBACK:
                 * If File is unavailable, try preview.
                 */

                else if (result.preview) {

                    console.log(
                        "File unavailable. Using preview..."
                    );


                    imageData =
                        await new Promise(
                            (resolve, reject) => {

                                const img =
                                    new Image();

                                img.onload = () => {

                                    resolve({

                                        dataUrl:
                                            result.preview,

                                        width:
                                            img.naturalWidth ||
                                            img.width,

                                        height:
                                            img.naturalHeight ||
                                            img.height,

                                        type:
                                            "image/jpeg"

                                    });

                                };


                                img.onerror =
                                    reject;


                                img.src =
                                    result.preview;

                            }
                        );

                }


                if (!imageData) {

                    throw new Error(
                        "No image data available"
                    );

                }


                console.log(
                    "Image loaded:",
                    imageData
                );


                /*
                 * Convert everything to JPEG.
                 *
                 * This avoids WEBP/PNG compatibility issues.
                 */

                const jpegData =
                    await convertImageToJPEG(
                        imageData.dataUrl
                    );


                const maxWidth =
                    pageWidth -
                    margin * 2;

                const maxHeight = 75;


                let imageWidth =
                    imageData.width;

                let imageHeight =
                    imageData.height;


                const ratio =
                    Math.min(

                        maxWidth /
                            imageWidth,

                        maxHeight /
                            imageHeight

                    );


                imageWidth =
                    imageWidth * ratio;

                imageHeight =
                    imageHeight * ratio;


                const imageX =
                    (
                        pageWidth -
                        imageWidth
                    ) / 2;


                /*
                 * IMAGE BORDER
                 */

                doc.setDrawColor(
                    210,
                    210,
                    210
                );

                doc.setLineWidth(
                    0.3
                );


                doc.roundedRect(

                    imageX - 2,

                    y - 2,

                    imageWidth + 4,

                    imageHeight + 4,

                    2,

                    2,

                    "S"

                );


                /*
                 * ADD IMAGE
                 */

                doc.addImage(

                    jpegData,

                    "JPEG",

                    imageX,

                    y,

                    imageWidth,

                    imageHeight,

                    undefined,

                    "MEDIUM"

                );


                y +=
                    imageHeight +
                    12;


                imageAdded = true;


                console.log(
                    "✅ PDF IMAGE ADDED SUCCESSFULLY"
                );

            } catch (imageError) {

                console.error(
                    "❌ PDF IMAGE ERROR:",
                    imageError
                );

                /*
                 * Continue generating the PDF
                 * even if image fails.
                 */

                y += 5;

            }


            /* =================================================
               SUMMARY
            ================================================= */

            doc.setFontSize(11);

            setPdfFont(
                doc,
                "bold"
            );

            doc.text(
                t.pdf.crop,
                margin,
                y
            );


            setPdfFont(
                doc,
                "normal"
            );

            doc.text(

                cropType === "maize"
                    ? t.header.maize
                    : t.header.rice,

                margin + 32,

                y

            );


            y += 7;


            /* =================================================
               DISEASE
            ================================================= */

            setPdfFont(
                doc,
                "bold"
            );

            doc.text(
                t.pdf.disease,
                margin,
                y
            );


            setPdfFont(
                doc,
                "normal"
            );

            doc.text(

                getDiseaseName(
                    result.disease
                ),

                margin + 32,

                y

            );


            y += 7;


            /* =================================================
               CONFIDENCE
            ================================================= */

            setPdfFont(
                doc,
                "bold"
            );

            doc.text(
                t.pdf.confidence,
                margin,
                y
            );


            setPdfFont(
                doc,
                "normal"
            );

            doc.text(

                `${result.confidence}%`,

                margin + 32,

                y

            );


            y += 12;


            /* =================================================
               PREVENTION
            ================================================= */

            doc.setFontSize(14);

            setPdfFont(
                doc,
                "bold"
            );

            doc.text(
                t.pdf.prevention,
                margin,
                y
            );

            y += 6;


            const prevention =
                getPrevention(
                    result.disease
                );


            autoTable(doc, {

                startY: y,

                margin: {

                    left: margin,

                    right: margin

                },

                head: [

                    [

                        "#",

                        t.pdf.prevention

                    ]

                ],

                body:

                    prevention.map(

                        (item, index) => [

                            index + 1,

                            item

                        ]

                    ),

                theme: "grid",

                styles: {

                    font:
                        isHindi
                            ? "NotoSansDevanagari-Regular"
                            : "helvetica",

                    fontStyle:
                        "normal",

                    fontSize:
                        8,

                    cellPadding:
                        3,

                    overflow:
                        "linebreak"

                },

                headStyles: {

                    font:
                        isHindi
                            ? "NotoSansDevanagari-Bold"
                            : "helvetica",

                    fontStyle:
                        isHindi
                            ? "normal"
                            : "bold",

                    fontSize:
                        8

                },

                bodyStyles: {

                    font:
                        isHindi
                            ? "NotoSansDevanagari-Regular"
                            : "helvetica"

                }

            });


            y =
                doc.lastAutoTable.finalY +
                10;


            /* =================================================
               PESTICIDES
            ================================================= */

            if (
                y >
                pageHeight - 50
            ) {

                doc.addPage();

                y = 18;

            }


            doc.setFontSize(14);

            setPdfFont(
                doc,
                "bold"
            );

            doc.text(
                t.pdf.pesticides,
                margin,
                y
            );

            y += 7;


            doc.setFontSize(9);

            setPdfFont(
                doc,
                "normal"
            );


            const pesticide =
                getPesticideInfo(
                    result.disease
                );


            pesticide.activeIngredients.forEach(

                (item, index) => {

                    y =
                        addWrappedText(

                            doc,

                            `${index + 1}. ${item}`,

                            margin,

                            y,

                            pageWidth -
                                margin * 2,

                            5

                        );

                    y += 2;

                }

            );


            y += 2;


            /* =================================================
               MANAGEMENT
            ================================================= */

            setPdfFont(
                doc,
                "bold"
            );

            doc.text(

                isHindi
                    ? "प्रबंधन:"
                    : "Management:",

                margin,

                y

            );


            y += 5;


            setPdfFont(
                doc,
                "normal"
            );


            y =
                addWrappedText(

                    doc,

                    pesticide.approach,

                    margin,

                    y,

                    pageWidth -
                        margin * 2,

                    5

                );


            y += 8;


            /* =================================================
               DESI TIPS
            ================================================= */

            if (
                y >
                pageHeight - 55
            ) {

                doc.addPage();

                y = 18;

            }


            doc.setFontSize(14);

            setPdfFont(
                doc,
                "bold"
            );

            doc.text(
                t.pdf.desiTips,
                margin,
                y
            );

            y += 7;


            doc.setFontSize(9);

            setPdfFont(
                doc,
                "normal"
            );


            const desiTips =
                getDesiTips(
                    result.disease
                );


            desiTips.forEach(

                (item, index) => {

                    y =
                        addWrappedText(

                            doc,

                            `${index + 1}. ${item}`,

                            margin,

                            y,

                            pageWidth -
                                margin * 2,

                            5

                        );


                    y += 2;


                    if (
                        y >
                        pageHeight - 25
                    ) {

                        doc.addPage();

                        y = 18;

                        setPdfFont(
                            doc,
                            "normal"
                        );

                    }

                }

            );


            /* =================================================
               MONITORING
            ================================================= */

            if (
                y >
                pageHeight - 55
            ) {

                doc.addPage();

                y = 18;

            }


            y += 5;


            doc.setFontSize(14);

            setPdfFont(
                doc,
                "bold"
            );

            doc.text(
                t.pdf.monitoring,
                margin,
                y
            );


            y += 7;


            doc.setFontSize(9);

            setPdfFont(
                doc,
                "normal"
            );


            t.monitoring.items.forEach(

                (item, index) => {

                    y =
                        addWrappedText(

                            doc,

                            `${index + 1}. ${item}`,

                            margin,

                            y,

                            pageWidth -
                                margin * 2,

                            5

                        );


                    y += 2;


                    if (
                        y >
                        pageHeight - 20
                    ) {

                        doc.addPage();

                        y = 18;

                        setPdfFont(
                            doc,
                            "normal"
                        );

                    }

                }

            );


            /* =================================================
               FOOTER
            ================================================= */

            const pageCount =
                doc.internal.getNumberOfPages();


            for (
                let i = 1;
                i <= pageCount;
                i++
            ) {

                doc.setPage(i);

                doc.setFontSize(7);

                doc.setTextColor(
                    120,
                    120,
                    120
                );

                setPdfFont(
                    doc,
                    "normal"
                );


                doc.text(

                    `SurkshaKavach • ${i}/${pageCount}`,

                    pageWidth / 2,

                    pageHeight - 8,

                    {
                        align: "center"
                    }

                );

            }


            /* =================================================
               FILE NAME
            ================================================= */

            const safeDisease =
                String(result.disease)

                    .replace(
                        /[^a-z0-9]+/gi,
                        "_"
                    )

                    .toLowerCase();


            doc.save(

                `SurkshaKavach_${safeDisease}_Report.pdf`

            );


            console.log(
                "PDF generated successfully."
            );


        } catch (error) {

            console.error(
                "PDF generation failed:",
                error
            );


            alert(

                isHindi

                    ? "PDF बनाने में समस्या हुई। कृपया दोबारा प्रयास करें।"

                    : "Unable to generate the PDF. Please try again."

            );

        } finally {

            setGeneratingPDF(false);

        }

    };


    /* =====================================================
       NO RESULTS
    ===================================================== */

    if (results.length === 0) {

        return (

            <main
                className="
                    min-h-screen
                    bg-background-body
                    flex
                    flex-col
                    justify-center
                    items-center
                    gap-5
                    px-4
                "
            >

                <h2
                    className="
                        text-primary
                        text-3xl
                        font-semibold
                        text-center
                    "
                >
                    {t.noResults.title}
                </h2>


                <button
                    onClick={() =>
                        navigate("/detection")
                    }
                    className="btn-2"
                >
                    {t.noResults.button}
                </button>

            </main>

        );

    }


    /* =====================================================
       RESULTS PAGE
    ===================================================== */

    return (

        <main
            className="
                pt-24
                pb-20
                bg-background-body
                min-h-screen
                px-4
                lg:px-10
            "
        >

            {/* HEADER */}

            <section
                className="
                    max-w-7xl
                    mx-auto
                "
            >

                <button
                    onClick={() =>
                        navigate("/detection")
                    }
                    className="
                        flex
                        items-center
                        gap-2
                        text-secondary
                        font-secondary
                        hover:text-primary
                        transition
                        mb-8
                    "
                >

                    <LuArrowLeft
                        className="size-5"
                    />

                    {t.header.scanAnother}

                </button>


                <div
                    className="
                        flex
                        flex-col
                        gap-3
                    "
                >

                    <div
                        className="
                            flex
                            items-center
                            gap-3
                        "
                    >

                        <LuLeaf
                            className="
                                size-7
                                text-primary
                            "
                        />

                        <span
                            className="
                                uppercase
                                tracking-wider
                                text-secondary
                                font-muted
                                text-sm
                            "
                        >

                            {
                                cropType === "maize"
                                    ? t.header.maize
                                    : t.header.rice
                            }

                        </span>

                    </div>


                    <h1
                        className="
                            text-primary
                            text-4xl
                            md:text-5xl
                            font-semibold
                        "
                    >
                        {t.header.reportTitle}
                    </h1>


                    <p
                        className="
                            text-secondary
                            font-secondary
                            text-lg
                            max-w-3xl
                        "
                    >
                        {t.header.description}
                    </p>

                </div>

            </section>


            {/* RESULTS */}

            <section
                className="
                    max-w-7xl
                    mx-auto
                    mt-12
                    grid
                    gap-10
                "
            >

                {
                    results.map(
                        (result, index) => {

                            const prevention =
                                getPrevention(
                                    result.disease
                                );

                            const pesticide =
                                getPesticideInfo(
                                    result.disease
                                );

                            const desiTips =
                                getDesiTips(
                                    result.disease
                                );

                            const confidenceLevel =
                                getConfidenceLevel(
                                    result.confidence
                                );


                            return (

                                <article
                                    key={
                                        result.id ||
                                        `${result.disease}-${index}`
                                    }
                                    className="
                                        bg-background-body-2
                                        border
                                        border-gray-300
                                        rounded-3xl
                                        overflow-hidden
                                        shadow-sm
                                    "
                                >

                                    {/* IMAGE + PREDICTION */}

                                    <div
                                        className="
                                            grid
                                            lg:grid-cols-2
                                        "
                                    >

                                        <div
                                            className="
                                                min-h-[300px]
                                                lg:min-h-[500px]
                                                bg-black/5
                                            "
                                        >

                                            <img
                                                src={
                                                    result.preview
                                                }
                                                alt={
                                                    result.name ||
                                                    result.disease
                                                }
                                                className="
                                                    w-full
                                                    h-full
                                                    object-cover
                                                "
                                            />

                                        </div>


                                        <div
                                            className="
                                                p-6
                                                md:p-10
                                                flex
                                                flex-col
                                                justify-center
                                                gap-7
                                            "
                                        >

                                            <div>

                                                <p
                                                    className="
                                                        text-secondary
                                                        font-muted
                                                        text-sm
                                                        mb-2
                                                        uppercase
                                                        tracking-wider
                                                    "
                                                >
                                                    {t.prediction}
                                                </p>


                                                <h2
                                                    className="
                                                        text-primary
                                                        text-3xl
                                                        md:text-4xl
                                                        font-semibold
                                                    "
                                                >
                                                    {
                                                        getDiseaseName(
                                                            result.disease
                                                        )
                                                    }
                                                </h2>

                                            </div>


                                            {/* CONFIDENCE */}

                                            <div
                                                className="
                                                    flex
                                                    items-center
                                                    gap-4
                                                "
                                            >

                                                <LuCircleCheck
                                                    className="
                                                        size-7
                                                        text-primary
                                                    "
                                                />


                                                <div>

                                                    <p
                                                        className="
                                                            text-secondary
                                                            text-sm
                                                            font-secondary
                                                        "
                                                    >
                                                        {
                                                            t.confidence.title
                                                        }
                                                    </p>


                                                    <p
                                                        className="
                                                            text-primary
                                                            text-2xl
                                                            font-semibold
                                                            font-secondary
                                                        "
                                                    >
                                                        {
                                                            result.confidence
                                                        }%
                                                    </p>

                                                </div>

                                            </div>


                                            {/* CONFIDENCE MESSAGE */}

                                            <div
                                                className="
                                                    rounded-2xl
                                                    border
                                                    border-gray-300
                                                    p-4
                                                "
                                            >

                                                <p
                                                    className="
                                                        text-primary
                                                        font-semibold
                                                        mb-1
                                                    "
                                                >
                                                    {
                                                        t.confidence[
                                                            confidenceLevel
                                                        ]
                                                    }
                                                </p>


                                                <p
                                                    className="
                                                        text-secondary
                                                        text-sm
                                                        font-secondary
                                                        leading-6
                                                    "
                                                >
                                                    {
                                                        t.confidenceText[
                                                            confidenceLevel
                                                        ]
                                                    }
                                                </p>

                                            </div>


                                            {/* PDF */}

                                            <button
                                                onClick={() =>
                                                    saveReportAsPDF(
                                                        result
                                                    )
                                                }
                                                disabled={
                                                    generatingPDF
                                                }
                                                className="
                                                    btn-2
                                                    flex
                                                    items-center
                                                    justify-center
                                                    gap-2
                                                    w-full
                                                    md:w-fit
                                                "
                                            >

                                                <LuDownload
                                                    className="size-5"
                                                />

                                                {
                                                    generatingPDF

                                                        ? t.pdf.generating

                                                        : t.pdf.saveButton
                                                }

                                            </button>

                                        </div>

                                    </div>


                                    {/* GRAD-CAM SHOWCASE */}

                                    {result.gradcam && (
                                        <section
                                            className="
                                                p-6
                                                md:p-10
                                                border-t
                                                border-gray-300
                                                space-y-6
                                            "
                                        >
                                            {/* HEADER */}

                                            <div className="flex flex-col gap-2">
                                                <div className="flex items-center gap-2">
                                                    <LuEye className="size-6 text-primary" />

                                                    <h3 className="
                                                        text-primary
                                                        text-xl
                                                        md:text-2xl
                                                        font-semibold
                                                    ">
                                                        Grad-CAM Visualization
                                                    </h3>
                                                </div>

                                                <p className="
                                                    text-secondary
                                                    font-secondary
                                                    text-sm
                                                    leading-6
                                                    max-w-3xl
                                                ">
                                                    Explore the image regions that contributed
                                                    to the model's disease prediction using
                                                    Gradient-weighted Class Activation Mapping.
                                                </p>
                                            </div>

                                            {/* IMAGE COMPARISON */}

                                            <div className="
                                                grid
                                                md:grid-cols-2
                                                gap-6
                                            ">

                                                {/* ORIGINAL IMAGE */}

                                                <div className="
                                                    rounded-2xl
                                                    overflow-hidden
                                                    border
                                                    border-gray-300
                                                    bg-background-body
                                                ">
                                                    <div className="
                                                        px-4
                                                        py-3
                                                        border-b
                                                        border-gray-300
                                                    ">
                                                        <h4 className="
                                                            text-primary
                                                            font-semibold
                                                        ">
                                                            Original Image
                                                        </h4>

                                                        <p className="
                                                            text-secondary
                                                            text-xs
                                                            font-secondary
                                                            mt-1
                                                        ">
                                                            Uploaded leaf image
                                                        </p>
                                                    </div>

                                                    <div className="
                                                        aspect-square
                                                        bg-black/5
                                                    ">
                                                        <img
                                                            src={result.preview}
                                                            alt="Original uploaded leaf"
                                                            className="
                                                                w-full
                                                                h-full
                                                                object-contain
                                                            "
                                                        />
                                                    </div>
                                                </div>

                                                {/* GRAD-CAM IMAGE */}

                                                <div className="
                                                    rounded-2xl
                                                    overflow-hidden
                                                    border
                                                    border-gray-300
                                                    bg-background-body
                                                ">
                                                    <div className="
                                                        px-4
                                                        py-3
                                                        border-b
                                                        border-gray-300
                                                    ">
                                                        <h4 className="
                                                            text-primary
                                                            font-semibold
                                                        ">
                                                            Grad-CAM Heatmap
                                                        </h4>

                                                        <p className="
                                                            text-secondary
                                                            text-xs
                                                            font-secondary
                                                            mt-1
                                                        ">
                                                            Model attention visualization
                                                        </p>
                                                    </div>

                                                    <div className="
                                                        aspect-square
                                                        bg-black/5
                                                    ">
                                                        <img
                                                            src={result.gradcam}
                                                            alt={`Grad-CAM visualization for ${result.disease}`}
                                                            className="
                                                                w-full
                                                                h-full
                                                                object-contain
                                                            "
                                                        />
                                                    </div>
                                                </div>

                                            </div>

                                            {/* EXPLANATION */}

                                            <div className="
                                                rounded-2xl
                                                border
                                                border-gray-300
                                                p-5
                                                flex
                                                gap-3
                                            ">
                                                <LuInfo className="
                                                    size-5
                                                    shrink-0
                                                    text-primary
                                                    mt-0.5
                                                "/>

                                                <div>
                                                    <h4 className="
                                                        text-primary
                                                        font-semibold
                                                        mb-1
                                                    ">
                                                        Understanding Grad-CAM
                                                    </h4>

                                                    <p className="
                                                        text-secondary
                                                        text-sm
                                                        leading-6
                                                        font-secondary
                                                    ">
                                                        The highlighted regions represent image
                                                        features that contributed to the model's
                                                        prediction of{" "}
                                                        <span className="font-semibold text-primary">
                                                            {getDiseaseName(result.disease)}
                                                        </span>.
                                                        This visualization helps interpret the
                                                        model's output, but does not independently
                                                        confirm the disease or guarantee prediction
                                                        accuracy.
                                                    </p>
                                                </div>
                                            </div>

                                        </section>
                                    )}



                                    {/* DETAILED REPORT */}

                                    <div
                                        className="
                                            p-6
                                            md:p-10
                                            border-t
                                            border-gray-300
                                        "
                                    >

                                        <div
                                            className="
                                                grid
                                                md:grid-cols-2
                                                xl:grid-cols-3
                                                gap-8
                                            "
                                        >

                                            {/* PREVENTION */}

                                            <section>

                                                <div
                                                    className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                        mb-4
                                                    "
                                                >

                                                    <LuShieldCheck
                                                        className="
                                                            size-5
                                                            text-primary
                                                        "
                                                    />

                                                    <h3
                                                        className="
                                                            text-primary
                                                            font-semibold
                                                            text-lg
                                                        "
                                                    >
                                                        {
                                                            t.sections
                                                                .prevention
                                                        }
                                                    </h3>

                                                </div>


                                                <ul
                                                    className="
                                                        list-disc
                                                        pl-5
                                                        space-y-3
                                                        text-secondary
                                                        font-secondary
                                                        text-sm
                                                        leading-6
                                                    "
                                                >

                                                    {
                                                        prevention.map(
                                                            (
                                                                item,
                                                                itemIndex
                                                            ) => (

                                                                <li
                                                                    key={
                                                                        itemIndex
                                                                    }
                                                                >
                                                                    {item}
                                                                </li>

                                                            )
                                                        )
                                                    }

                                                </ul>

                                            </section>


                                            {/* PESTICIDES */}

                                            <section>

                                                <div
                                                    className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                        mb-4
                                                    "
                                                >

                                                    <LuFlaskConical
                                                        className="
                                                            size-5
                                                            text-primary
                                                        "
                                                    />

                                                    <h3
                                                        className="
                                                            text-primary
                                                            font-semibold
                                                            text-lg
                                                        "
                                                    >
                                                        {
                                                            t.sections
                                                                .pesticides
                                                        }
                                                    </h3>

                                                </div>


                                                <ul
                                                    className="
                                                        list-disc
                                                        pl-5
                                                        space-y-3
                                                        text-secondary
                                                        font-secondary
                                                        text-sm
                                                        leading-6
                                                    "
                                                >

                                                    {
                                                        pesticide
                                                            .activeIngredients
                                                            .map(
                                                                (
                                                                    item,
                                                                    itemIndex
                                                                ) => (

                                                                    <li
                                                                        key={
                                                                            itemIndex
                                                                        }
                                                                    >
                                                                        {item}
                                                                    </li>

                                                                )
                                                            )
                                                    }

                                                </ul>


                                                <div
                                                    className="
                                                        mt-5
                                                        p-4
                                                        rounded-2xl
                                                        bg-black/5
                                                    "
                                                >

                                                    <p
                                                        className="
                                                            text-primary
                                                            font-semibold
                                                            text-sm
                                                            mb-1
                                                        "
                                                    >
                                                        {
                                                            isHindi
                                                                ? "प्रबंधन"
                                                                : "Management"
                                                        }
                                                    </p>


                                                    <p
                                                        className="
                                                            text-secondary
                                                            text-sm
                                                            leading-6
                                                            font-secondary
                                                        "
                                                    >
                                                        {
                                                            pesticide.approach
                                                        }
                                                    </p>

                                                </div>

                                            </section>


                                            {/* DESI TIPS */}

                                            <section>

                                                <div
                                                    className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                        mb-4
                                                    "
                                                >

                                                    <LuSprout
                                                        className="
                                                            size-5
                                                            text-primary
                                                        "
                                                    />

                                                    <h3
                                                        className="
                                                            text-primary
                                                            font-semibold
                                                            text-lg
                                                        "
                                                    >
                                                        {
                                                            t.sections
                                                                .desiTips
                                                        }
                                                    </h3>

                                                </div>


                                                <ul
                                                    className="
                                                        list-disc
                                                        pl-5
                                                        space-y-3
                                                        text-secondary
                                                        font-secondary
                                                        text-sm
                                                        leading-6
                                                    "
                                                >

                                                    {
                                                        desiTips.map(
                                                            (
                                                                item,
                                                                itemIndex
                                                            ) => (

                                                                <li
                                                                    key={
                                                                        itemIndex
                                                                    }
                                                                >
                                                                    {item}
                                                                </li>

                                                            )
                                                        )
                                                    }

                                                </ul>

                                            </section>

                                        </div>


                                        {/* IMMEDIATE ACTIONS */}

                                        <section
                                            className="
                                                mt-10
                                                pt-8
                                                border-t
                                                border-gray-300
                                            "
                                        >

                                            <div
                                                className="
                                                    flex
                                                    items-center
                                                    gap-2
                                                    mb-5
                                                "
                                            >

                                                <LuClipboardCheck
                                                    className="
                                                        size-5
                                                        text-primary
                                                    "
                                                />

                                                <h3
                                                    className="
                                                        text-primary
                                                        font-semibold
                                                        text-xl
                                                    "
                                                >
                                                    {
                                                        t.sections
                                                            .immediateActions
                                                    }
                                                </h3>

                                            </div>


                                            <div
                                                className="
                                                    grid
                                                    sm:grid-cols-2
                                                    lg:grid-cols-4
                                                    gap-4
                                                "
                                            >

                                                {
                                                    t.immediateActions
                                                        .items
                                                        .map(
                                                            (
                                                                item,
                                                                itemIndex
                                                            ) => (

                                                                <div
                                                                    key={
                                                                        itemIndex
                                                                    }
                                                                    className="
                                                                        rounded-2xl
                                                                        border
                                                                        border-gray-300
                                                                        p-5
                                                                    "
                                                                >

                                                                    <span
                                                                        className="
                                                                            block
                                                                            text-primary
                                                                            font-semibold
                                                                            mb-2
                                                                        "
                                                                    >
                                                                        0
                                                                        {
                                                                            itemIndex +
                                                                            1
                                                                        }
                                                                    </span>


                                                                    <p
                                                                        className="
                                                                            text-secondary
                                                                            text-sm
                                                                            leading-6
                                                                            font-secondary
                                                                        "
                                                                    >
                                                                        {item}
                                                                    </p>

                                                                </div>

                                                            )
                                                        )
                                                }

                                            </div>

                                        </section>


                                        {/* MONITORING */}

                                        <section
                                            className="
                                                mt-10
                                                pt-8
                                                border-t
                                                border-gray-300
                                            "
                                        >

                                            <div
                                                className="
                                                    flex
                                                    items-center
                                                    gap-2
                                                    mb-5
                                                "
                                            >

                                                <LuEye
                                                    className="
                                                        size-5
                                                        text-primary
                                                    "
                                                />

                                                <h3
                                                    className="
                                                        text-primary
                                                        font-semibold
                                                        text-xl
                                                    "
                                                >
                                                    {
                                                        t.sections
                                                            .monitoring
                                                    }
                                                </h3>

                                            </div>


                                            <div
                                                className="
                                                    grid
                                                    sm:grid-cols-2
                                                    lg:grid-cols-4
                                                    gap-4
                                                "
                                            >

                                                {
                                                    t.monitoring
                                                        .items
                                                        .map(
                                                            (
                                                                item,
                                                                itemIndex
                                                            ) => (

                                                                <div
                                                                    key={
                                                                        itemIndex
                                                                    }
                                                                    className="
                                                                        flex
                                                                        gap-3
                                                                        rounded-2xl
                                                                        p-4
                                                                        bg-black/5
                                                                    "
                                                                >

                                                                    <LuCircleCheck
                                                                        className="
                                                                            size-5
                                                                            shrink-0
                                                                            text-primary
                                                                            mt-0.5
                                                                        "
                                                                    />

                                                                    <p
                                                                        className="
                                                                            text-secondary
                                                                            text-sm
                                                                            leading-6
                                                                            font-secondary
                                                                        "
                                                                    >
                                                                        {item}
                                                                    </p>

                                                                </div>

                                                            )
                                                        )
                                                }

                                            </div>

                                        </section>

                                    </div>

                                </article>

                            );

                        }
                    )
                }

            </section>

        </main>

    );

}