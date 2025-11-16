import React, { useEffect, useState } from "react";
const Slider = ({ children, width = "200px", duration = 40, toRight = false, pauseOnHover = false, blurBorders = false, blurBorderColor = "#fff", }) => {
    const [idNanoid, setIdNanoid] = useState("");
    // Generate a random string ID for keyframes
    const generarCadenaAleatoria = () => {
        let cadena = "";
        const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        for (let i = 0; i < 10; i++) {
            cadena += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
        }
        return cadena;
    };
    useEffect(() => {
        setIdNanoid(generarCadenaAleatoria());
    }, []);
    useEffect(() => {
        if (!children.length)
            return;
        // Calculate the total translation value based on children length and width
        const totalTranslateX = `calc(${toRight ? "" : "-"}${width} * ${children.length})`;
        // Dynamically create the CSS keyframes for the animation
        const style = document.createElement("style");
        const keyFrames = `
      @keyframes slider_logo_slider_${idNanoid} {
        0% {
          transform: translateX(0);
        }
        100% {
          transform: translateX(${totalTranslateX});
        }
      }`;
        style.textContent = keyFrames;
        document.head.appendChild(style);
        // Cleanup the created styles on component unmount
        return () => {
            document.head.removeChild(style);
        };
    }, [toRight, width, children, idNanoid]);
    const handleMouseEnter = () => {
        const sliderElement = document.getElementById(`slider_${idNanoid}`);
        if (sliderElement)
            sliderElement.style.animationPlayState = "paused";
    };
    const handleMouseLeave = () => {
        const sliderElement = document.getElementById(`slider_${idNanoid}`);
        if (sliderElement)
            sliderElement.style.animationPlayState = "running";
    };
    return (React.createElement("div", { style: { position: "relative" } },
        React.createElement("div", { style: {
                width: "100%",
                height: "auto",
                margin: "auto",
                overflow: "hidden",
                position: "relative",
            }, onMouseEnter: () => pauseOnHover && handleMouseEnter(), onMouseLeave: () => pauseOnHover && handleMouseLeave(), id: `slider_wrapper_${idNanoid}` },
            React.createElement("div", { style: {
                    display: "flex",
                    animation: `slider_logo_slider_${idNanoid} ${duration}s linear infinite`,
                    width: `calc(${width} * ${children.length * 3})`,
                }, id: `slider_${idNanoid}` },
                children.map((child, i) => (React.createElement(React.Fragment, { key: i }, React.cloneElement(child, { width })))),
                children.map((child, i) => (React.createElement(React.Fragment, { key: i }, React.cloneElement(child, { width })))),
                children.map((child, i) => (React.createElement(React.Fragment, { key: i }, React.cloneElement(child, { width })))))),
        blurBorders && (React.createElement(React.Fragment, null,
            React.createElement("div", { style: {
                    position: "absolute",
                    right: 0,
                    top: 0,
                    width: "180px",
                    transform: "rotate(180deg)",
                    zIndex: 10,
                    height: "105%",
                    background: `linear-gradient(90deg, ${blurBorderColor} 10%, rgba(255, 255, 255, 0) 80%)`,
                } }),
            React.createElement("div", { style: {
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: "180px",
                    zIndex: 10,
                    height: "120%",
                    background: `linear-gradient(90deg, ${blurBorderColor} 10%, rgba(255, 255, 255, 0) 80%)`,
                } })))));
};
// Slide component definition with TypeScript
const Slide = ({ children, width = "200px", ...props }) => {
    return (React.createElement("div", { style: {
            width: width,
            alignItems: "center",
            display: "flex",
        }, ...props }, children));
};
// Assign the Slide component to Slider.Slide
Slider.Slide = Slide;
export default Slider;
