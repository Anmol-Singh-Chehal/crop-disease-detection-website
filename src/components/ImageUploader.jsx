import { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";

import {
  LuUpload,
  LuX,
  LuScanSearch
} from "react-icons/lu";
import { useTheme } from "next-themes";

export default function ImageUploader() {
    const {theme, setTheme} = useTheme();

    const [images, setImages] = useState([]);

    const onDrop = useCallback((acceptedFiles) => {
        const newImages = acceptedFiles.map(file => ({
            id: crypto.randomUUID(),
            file,
            preview: URL.createObjectURL(file)
        }));

        setImages(prev => [...prev, ...newImages]);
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

    useEffect(() => {
        return () => {
            images.forEach(img => URL.revokeObjectURL(img.preview));
        };
    }, [images]);

    function removeImage(id){
        setImages(prev=>{
            const image = prev.find(img=>img.id===id);
            if(image){
                URL.revokeObjectURL(image.preview);
            }
            return prev.filter(img=>img.id!==id);
        });
    }

    return (
        <section className="sm:px-4 lg:px-0 bg-background-body w-full flex flex-col justify-center items-center lg:w-2/3">

            <div {...getRootProps()} className={`border-2 border-dashed rounded-3xl  cursor-pointer transition-all duration-300 w-full py-12 bg-background-body-2
            ${isDragActive ? "border-primary bg-primary/5 scale-[1.02]" : "border-gray-300 hover:border-primary"}`}>

                <input {...getInputProps()} />

                <div className="flex flex-col items-center gap-5">
                    <div className="size-20 rounded-full bg-primary/10 flex justify-center items-center">
                    <LuUpload className="size-10 text-primary"/>
                </div>

                <h2 className="text-center heading-lg text-primary font-semibold">Drag & Drop Images</h2>
                <p className="font-secondary text-secondary">or click to browse</p>
                <button className={`btn-2 outline-0  hover:-translate-y-1 ease-in-out duration-200 
                ${theme == "light" ? "bg-primary text-white" : "bg-background-body text-white"}`} onClick={open}>Browse Images</button>
                <p className="text-secondary text-sm">PNG • JPG • JPEG • WEBP</p>
            </div>

        </div>  
        
        {
            images.length > 0 && (
                <section className="space-y-4">
                    <div className="flex justify-between items-center">

                        <h3 className="heading-lg text-primary font-semibold sm:pt-4">
                        Selected Images
                        </h3>

                        <span className="font-secondary text-secondary">
                        {images.length} image{images.length > 1 && "s"}
                        </span>

                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {
                        images.map(image => (
                            <div key={image.id} className="group relative overflow-hidden rounded-2xl border border-gray-300 bg-white aspect-square">

                                <img src={image.preview} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 "/>

                                <button onClick={(e) => {
                                            e.stopPropagation();
                                            removeImage(image.id);
                                        }}
                                className={` absolute top-2 right-2 size-8 rounded-full  backdrop-blur flex justify-center items-center  transition duration-300 shadow-lg hover:bg-red-500 hover:text-white cursor-pointer group  
                                ${theme == "light" ? "bg-white/90" : "bg-background-body-2"}`}>
                                    <LuX className={`size-4 ${theme=="light" ? "": "text-primary group-hover:text-white"}`} />
                                </button>

                            </div>

                        ))
                    }
                    </div>
                </section>
            )
        }

        <div className="flex justify-end pt-6">
        <button
            disabled={images.length === 0}
            className={`
            btn-2 w-full gap-4 group
            ${
                images.length === 0
                ? "opacity-50 bg-white text-primary cursor-not-allowed"
                : "hover:scale-105 active:scale-95"
            }
            ${images.length > 0 ? (theme == "light" ? "bg-white hover:bg-primary" : "bg-background-body-2 hover:bg-primary hover:text-background-body-2") : ""}
            `}
        >
            <LuScanSearch className={`text-primary  sm:icon-sm ease-in-out duration-500 
            ${images.length > 0 ? (theme == "light" ? "bg-white group-hover:bg-primary group-hover:text-white" : "group-hover:text-background-body-2") : ""}`}/>

            Analyze Image{images.length > 1 ? "s" : ""}
        </button>
        </div> 
    </section>
);
}