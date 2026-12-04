import { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useNavigate } from "react-router-dom";

import {
    LuUpload,
    LuX,
    LuScanSearch,
    LuLoaderCircle
} from "react-icons/lu";

import { useTheme } from "next-themes";


export default function ImageUploader({ cropType }) {

    const { theme } = useTheme();
    const navigate = useNavigate();

    const [images, setImages] = useState([]);
    const [analyzing, setAnalyzing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState("");


    /*
    =====================================================
    CREATE PREVIEW
    =====================================================
    */

    const onDrop = useCallback((acceptedFiles) => {

        const newImages = acceptedFiles.map((file) => ({

            id: crypto.randomUUID(),

            file,

            preview: URL.createObjectURL(file)

        }));

        setImages((prev) => [
            ...prev,
            ...newImages
        ]);

        setError("");

    }, []);


    const {
        getRootProps,
        getInputProps,
        isDragActive,
        open
    } = useDropzone({

        onDrop,

        multiple: true,

        noClick: true,

        accept: {
            "image/png": [],
            "image/jpeg": [],
            "image/jpg": [],
            "image/webp": []
        }

    });


    /*
    =====================================================
    CLEANUP OBJECT URLS
    =====================================================
    
    IMPORTANT:
    Do NOT use [images] here.
    That would revoke old URLs every time state changes.
    */

    useEffect(() => {

        return () => {

            images.forEach((img) => {

                if (img.preview) {

                    URL.revokeObjectURL(
                        img.preview
                    );

                }

            });

        };

    }, []);


    /*
    =====================================================
    REMOVE IMAGE
    =====================================================
    */

    function removeImage(id) {

        setImages((prev) => {

            const image =
                prev.find(
                    (img) => img.id === id
                );

            if (image?.preview) {

                URL.revokeObjectURL(
                    image.preview
                );

            }

            return prev.filter(
                (img) => img.id !== id
            );

        });

    }


    /*
    =====================================================
    FILE -> DATA URL
    =====================================================
    
    This is the important part.

    A data URL survives navigation to Results.
    A blob/object URL may become invalid after the
    uploader component is unmounted.
    */

    const fileToDataURL = (file) => {

        return new Promise((resolve, reject) => {

            const reader = new FileReader();

            reader.onload = () => {

                resolve(
                    reader.result
                );

            };

            reader.onerror = () => {

                reject(
                    new Error(
                        "Unable to read image file."
                    )
                );

            };

            reader.readAsDataURL(file);

        });

    };


    /*
    =====================================================
    ANALYZE IMAGES
    =====================================================
    */

    async function analyzeImages() {

        if (
            !cropType ||
            images.length === 0
        ) {

            return;

        }

        setAnalyzing(true);
        setProgress(0);
        setError("");


        try {

            const endpoint = {
                maize: "https://crop-detection-models.onrender.com/predict/maize",
                rice: "https://crop-detection-models.onrender.com/predict/rice",
                eggplant: "https://crop-detection-models.onrender.com/predict/eggplant"
            }[cropType];

            // const endpoint = {
            //     maize: "http://127.0.0.1:8000/predict/maize",
            //     rice: "http://127.0.0.1:8000/predict/rice",
            //     eggplant: "http://127.0.0.1:8000/predict/eggplant"
            // }[cropType];

            const results = [];


            for (
                let i = 0;
                i < images.length;
                i++
            ) {

                const image =
                    images[i];


                /*
                -----------------------------------------
                SEND ORIGINAL FILE TO BACKEND
                -----------------------------------------
                */

                const formData =
                    new FormData();

                formData.append(
                    "file",
                    image.file
                );


                const response =
                    await fetch(
                        endpoint,
                        {
                            method: "POST",
                            body: formData
                        }
                    );


                if (!response.ok) {

                    throw new Error(
                        `Failed to analyze image ${i + 1}`
                    );

                }


                const prediction =
                    await response.json();


                /*
                -----------------------------------------
                CONVERT FILE TO PERMANENT DATA URL
                -----------------------------------------
                */

                const imageDataURL =
                    await fileToDataURL(
                        image.file
                    );


                /*
                -----------------------------------------
                SAVE RESULT
                -----------------------------------------
                */

                
                results.push({
                    id: image.id,

                    // Original image
                    preview: imageDataURL,

                    name: image.file.name,
                    crop: cropType,

                    // Prediction response
                    disease: prediction.disease,
                    confidence: prediction.confidence,
                    class_index: prediction.class_index,

                    // Grad-CAM response
                    gradcam: prediction.gradcam
                        ? `data:image/${prediction.gradcam_format || "png"};base64,${prediction.gradcam}`
                        : null,

                    gradcam_format: prediction.gradcam_format || "png",
                    gradcam_encoding: prediction.gradcam_encoding || "base64"
                });



                /*
                -----------------------------------------
                PROGRESS
                -----------------------------------------
                */

                const currentProgress =
                    Math.round(
                        (
                            (i + 1) /
                            images.length
                        ) * 100
                    );

                setProgress(
                    currentProgress
                );

            }


            /*
            =================================================
            NAVIGATE TO RESULTS
            =================================================
            */

            navigate(
                "/results",
                {

                    state: {

                        results,

                        cropType

                    }

                }
            );

        }

        catch (error) {

            console.error(
                "Prediction error:",
                error
            );

            setError(
                "Something went wrong while analyzing the images. Please try again."
            );

        }

        finally {

            setAnalyzing(false);

        }

    }


    /*
    =====================================================
    CAN ANALYZE
    =====================================================
    */

    const canAnalyze =
        cropType &&
        images.length > 0 &&
        !analyzing;


    /*
    =====================================================
    UI
    =====================================================
    */

    return (

        <section
            className="
                sm:px-4
                lg:px-0
                bg-background-body
                w-full
                flex
                flex-col
                justify-center
                items-center
                lg:w-2/3
            "
        >

            {/* DROPZONE */}

            <div
                {...getRootProps()}
                className={`
                    border-2
                    border-dashed
                    rounded-3xl
                    cursor-pointer
                    transition-all
                    duration-300
                    w-full
                    py-12
                    bg-background-body-2

                    ${
                        isDragActive
                            ? "border-primary bg-primary/5 scale-[1.02]"
                            : "border-gray-300 hover:border-primary"
                    }
                `}
            >

                <input
                    {...getInputProps()}
                />


                <div
                    className="
                        flex
                        flex-col
                        items-center
                        gap-5
                    "
                >

                    <div
                        className="
                            size-20
                            rounded-full
                            bg-primary/10
                            flex
                            justify-center
                            items-center
                        "
                    >

                        <LuUpload
                            className="
                                size-10
                                text-primary
                            "
                        />

                    </div>


                    <h2
                        className="
                            text-center
                            heading-lg
                            text-primary
                            font-semibold
                        "
                    >
                        Drag & Drop Images
                    </h2>


                    <p
                        className="
                            font-secondary
                            text-secondary
                        "
                    >
                        or click to browse
                    </p>


                    <button
                        type="button"
                        className={`
                            btn-2
                            outline-0
                            hover:-translate-y-1
                            ease-in-out
                            duration-200

                            ${
                                theme === "light"
                                    ? "bg-primary text-white"
                                    : "bg-background-body text-white"
                            }
                        `}
                        onClick={(e) => {

                            e.stopPropagation();

                            open();

                        }}
                    >
                        Browse Images
                    </button>


                    <p
                        className="
                            text-secondary
                            text-sm
                        "
                    >
                        PNG • JPG • JPEG • WEBP
                    </p>

                </div>

            </div>


            {/* ERROR */}

            {error && (

                <div
                    className="
                        w-full
                        mt-4
                        rounded-xl
                        border
                        border-red-300
                        bg-red-50
                        text-red-600
                        px-4
                        py-3
                        font-secondary
                        text-sm
                    "
                >
                    {error}
                </div>

            )}


            {/* SELECTED IMAGES */}

            {images.length > 0 && (

                <section
                    className="
                        space-y-4
                        w-full
                    "
                >

                    <div
                        className="
                            flex
                            justify-between
                            items-center
                        "
                    >

                        <h3
                            className="
                                heading-lg
                                text-primary
                                font-semibold
                                sm:pt-4
                            "
                        >
                            Selected Images
                        </h3>


                        <span
                            className="
                                font-secondary
                                text-secondary
                            "
                        >
                            {images.length} image
                            {images.length > 1 && "s"}
                        </span>

                    </div>


                    <div
                        className="
                            grid
                            sm:grid-cols-2
                            lg:grid-cols-4
                            gap-5
                        "
                    >

                        {images.map((image) => (

                            <div
                                key={image.id}
                                className="
                                    group
                                    relative
                                    overflow-hidden
                                    rounded-2xl
                                    border
                                    border-gray-300
                                    bg-white
                                    aspect-square
                                "
                            >

                                <img
                                    src={image.preview}
                                    alt=""
                                    className="
                                        w-full
                                        h-full
                                        object-cover
                                        transition-transform
                                        duration-500
                                        group-hover:scale-110
                                    "
                                />


                                {!analyzing && (

                                    <button
                                        type="button"
                                        onClick={(e) => {

                                            e.stopPropagation();

                                            removeImage(
                                                image.id
                                            );

                                        }}
                                        className={`
                                            absolute
                                            top-2
                                            right-2
                                            size-8
                                            rounded-full
                                            backdrop-blur
                                            flex
                                            justify-center
                                            items-center
                                            transition
                                            duration-300
                                            shadow-lg
                                            hover:bg-red-500
                                            hover:text-white
                                            cursor-pointer

                                            ${
                                                theme === "light"
                                                    ? "bg-white/90"
                                                    : "bg-background-body-2"
                                            }
                                        `}
                                    >

                                        <LuX
                                            className={`
                                                size-4

                                                ${
                                                    theme === "light"
                                                        ? ""
                                                        : "text-primary"
                                                }

                                                group-hover:text-white
                                            `}
                                        />

                                    </button>

                                )}

                            </div>

                        ))}

                    </div>

                </section>

            )}


            {/* PROGRESS */}

            {analyzing && (

                <div
                    className="
                        w-full
                        pt-6
                    "
                >

                    <div
                        className="
                            flex
                            justify-between
                            items-center
                            mb-2
                        "
                    >

                        <div
                            className="
                                flex
                                items-center
                                gap-2
                                text-primary
                                font-secondary
                                font-medium
                            "
                        >

                            <LuLoaderCircle
                                className="
                                    size-5
                                    animate-spin
                                "
                            />

                            Analyzing images...

                        </div>


                        <span
                            className="
                                text-secondary
                                font-secondary
                            "
                        >
                            {progress}%
                        </span>

                    </div>


                    <div
                        className="
                            w-full
                            h-3
                            bg-primary/10
                            rounded-full
                            overflow-hidden
                        "
                    >

                        <div
                            className="
                                h-full
                                bg-primary
                                rounded-full
                                transition-all
                                duration-500
                            "
                            style={{
                                width:
                                    `${progress}%`
                            }}
                        />

                    </div>

                </div>

            )}


            {/* ANALYZE BUTTON */}

            <div
                className="
                    flex
                    justify-end
                    pt-6
                    w-full
                "
            >

                <button
                    type="button"
                    disabled={!canAnalyze}
                    onClick={analyzeImages}
                    className={`
                        btn-2
                        w-full
                        gap-4
                        group

                        ${
                            !canAnalyze
                                ? "opacity-50 bg-white text-primary cursor-not-allowed"
                                : "hover:scale-[1.02] active:scale-95"
                        }

                        ${
                            canAnalyze
                                ? (
                                    theme === "light"
                                        ? "bg-white hover:bg-primary"
                                        : "bg-background-body-2 hover:bg-primary hover:text-background-body-2"
                                )
                                : ""
                        }
                    `}
                >

                    {analyzing ? (

                        <>

                            <LuLoaderCircle
                                className="
                                    icon-sm
                                    animate-spin
                                "
                            />

                            Analyzing...

                        </>

                    ) : (

                        <>

                            <LuScanSearch
                                className="
                                    text-primary
                                    icon-sm
                                "
                            />

                            Analyze Image
                            {images.length > 1 && "s"}

                        </>

                    )}

                </button>

            </div>

        </section>

    );

}