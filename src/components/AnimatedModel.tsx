
// import React, { useEffect, useRef, useState, ReactNode } from 'react';
// import { X, ChevronRight, Sparkles, Pencil, MapPin } from 'lucide-react';
// import '../App.css';
// interface AnimatedModalProps {
//     isOpen: boolean;
//     onClose: () => void;
//     children: ReactNode;
//     title?: React.ReactNode;
//     subtitle?: string;
//     illustration?: ReactNode;
//     type?: 'default' | 'warning' | 'success' | 'error' | 'info';
//     size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
//     closeOnOverlay?: boolean;
//     closeOnEscape?: boolean;
//     className?: string;
//     header?: ReactNode;
//     footer?: ReactNode;
//     dialogClassName?: string;
//     overlayClassName?: string;

// }

// export const AnimatedModal: React.FC<AnimatedModalProps> = ({
//     isOpen,
//     onClose,
//     children,
//     title,
//     subtitle,
//     illustration,
//     type = 'default',
//     size = 'md',
//     closeOnOverlay = true,
//     closeOnEscape = true,
//     className = '',
//     header,
//     footer,
//     dialogClassName = '',
//     overlayClassName = ''
// }) => {
//     const [isVisible, setIsVisible] = useState(false);
//     const [animationPhase, setAnimationPhase] = useState(0);
//     const modalRef = useRef<HTMLDivElement>(null);

//     useEffect(() => {
//         if (isOpen) {
//             setIsVisible(true);
//             document.body.style.overflow = 'hidden';
//             setTimeout(() => setAnimationPhase(1), 50);
//             setTimeout(() => setAnimationPhase(2), 200);
//         } else {
//             setAnimationPhase(0);
//             document.body.style.overflow = 'unset';
//             setTimeout(() => setIsVisible(false), 300);
//         }
//     }, [isOpen]);

//     if (!isVisible) return null;

//     return (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
//             {/* Backdrop */}
//             <div
//                 className={`
//                     fixed inset-0 bg-black/50 backdrop-blur-lg transition-opacity duration-500  pointer-events-none
//                     ${animationPhase > 0 ? 'opacity-100' : 'opacity-0'}
//                 `}
//                 onClick={onClose}
//             />

//             {/* Modal Container */}
//             <div
//                 ref={modalRef}
//                 className={`
//         relative w-full max-w-xl flex 
//         bg-white rounded-lg shadow-2xl
//         transition-transform duration-500 ease-out
//         ${animationPhase > 0 ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
//     `}
//             >
//                 {/* Side Panel with Orange Gradient */}
//                 <div className={`
//         hidden lg:flex lg:w-1/3 bg-gradient-to-br 
//         from-orange-500 via-orange-400 to-orange-600
//         p- flex-col justify-center items-center
//         transition-all duration-700 ease-out
//         ${animationPhase > 1 ? 'translate-x-0 opacity-100 ' : '-translate-x-full opacity-0'}
//     `}
//                 >
//                     <div className="relative h-full w-full flex items-center justify-center">
//                         {illustration || <Sparkles className="w-20 h-20 text-white" />}
//                     </div>
//                 </div>

//                 {/* Content Panel */}
//                 <div className="flex-1 flex flex-col bg-white">
//                     {/* Close Button */}
//                     <button
//                         onClick={onClose}
//                         className="absolute top-4 right-4 text-gray-700 hover:text-orange-500 transition-colors"
//                     >
//                         <X className="w-5 h-5" />
//                     </button>

//                     {/* Header */}
//                     <div className="border-b border-gray-100">
//                         {title && (
//                             <h2 className="text-lg ml-8 pt-4 font-bold text-gray-800">
//                                 {title}
//                             </h2>
//                         )}
//                         {subtitle && (
//                             <p className="mt-1 text-gray-600">{subtitle}</p>
//                         )}
//                     </div>

//                     {/* Content */}
//                     <div className="p-4 mb-2 overflow-y-auto max-h-[400px] hide-scrollbar">
//                         {children}
//                     </div>

//                     {/* Footer */}
//                     {footer && (
//                         <div className="p-4 border-t border-gray-100 max-h-screen mb-2 ">
//                             {footer}
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>

//     );
// };

// export default AnimatedModal;


import React, { useEffect, useRef, useState, ReactNode } from 'react';
import { X } from 'lucide-react';
import '../App.css';
import logo from '@assets/images/q-logo.png';

interface FoodImage {
    src: string;
    alt: string;
}

interface AnimatedModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    title?: React.ReactNode;
    subtitle?: string;
    foodImages?: FoodImage[];  // Array of your custom food images
    type?: 'default' | 'warning' | 'success' | 'error' | 'info';
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'custom' | 'custom1' | 'full';
    className?: string;
    header?: ReactNode;
    footer?: ReactNode;
}

// Default placeholder images (replace these with your actual images)
const FoodImages = [
    "//assets/images/burger.jpeg",
    "//assets/images/burger 2.jpeg",
    "//assets/images/noodles.jpeg",
    "//assets/images/biryani.jpg",
    "//assets/images/Curd-Rice.jpg",
    "//assets/images/meals.jpeg",
    "//assets/images/pizza.jpg",
    // "//assets/images/download.jpeg",

];
export const AnimatedModal: React.FC<AnimatedModalProps> = ({
    isOpen,
    onClose,
    children,
    title,
    subtitle,
    foodImages = FoodImages,
    size = 'md',
    footer
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const [animationPhase, setAnimationPhase] = useState(0);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isImageLoading, setIsImageLoading] = useState(true);
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
            document.body.style.overflow = 'hidden';
            setTimeout(() => setAnimationPhase(1), 50);
            setTimeout(() => setAnimationPhase(2), 200);
        } else {
            setAnimationPhase(0);
            document.body.style.overflow = 'unset';
            setTimeout(() => setIsVisible(false), 300);
        }
    }, [isOpen]);

    useEffect(() => {
        if (isVisible) {
            const interval = setInterval(() => {
                setCurrentImageIndex((prev) => (prev + 1) % foodImages.length);
            }, 2000);
            return () => clearInterval(interval);
        }
    }, [isVisible, foodImages.length]);

    // const handleImageLoad = () => {
    //     setIsImageLoading(false);
    // };
    if (!isVisible) return null;
    const getRandomImage = () => {
        const randomIndex = Math.floor(Math.random() * FoodImages.length);
        return FoodImages[randomIndex];
    };
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            {/* Backdrop with elegant blur effect */}
            <div
                className={`
                    fixed inset-0 bg-black/30 backdrop-blur-md transition-opacity duration-500 pointer-events-none
                    ${animationPhase > 0 ? 'opacity-100' : 'opacity-0'}
                `}
                onClick={onClose}
            />

            {/* Modal Container */}
            <div
                ref={modalRef}
                className={`
                     relative w-full 
                    ${size === 'sm' ? 'max-w-sm' : ''}
                    ${size === 'md' ? 'max-w-md' : ''}
                    ${size === 'lg' ? 'max-w-lg' : ''}
                    ${size === 'xl' ? 'max-w-xl' : ''}
                    ${size === '2xl' ? 'max-w-2xl' : ''}
                    ${size === 'custom' ? 'max-w-[calc(60%-8rem)]' : ''}
                    ${size === 'custom1' ? 'max-w-[calc(80%-8rem)]' : ''}  // Example with more space
                    ${size === 'full' ? 'w-full' : ''}

                flex  bg-white rounded-lg shadow-2xl overflow-hidden
                    transition-all duration-500 ease-out
                    ${animationPhase > 0 ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
                `}
            >
                {/* Decorative Side Panel with Image */}
                <div className={`
                    hidden lg:block lg:w-1/3 
                    low-bg-color
                    relative 
                    transition-all duration-700 ease-out
                    ${animationPhase > 1 ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}
                `}>
                    {/* Loading Overlay */}
                    {/* {isImageLoading && (
                        <div className="absolute inset-0 animate-pulse z-20" />
                    )} */}
                    <div className="flex flex-col items-center justify-center h-full">
                        <img
                            src={logo}
                            alt="QeuBox Logo"
                            className="w-100 h-100 mb-2"
                        />
                        <h1 className="text-3xl font-bold drop-shadow-lg mt-2 text-black">QEUBOX</h1>
                    </div>
                    {/* <div className="absolute inset-0 z-10" />
                    <div className="flex justify-center items-center h-full">
                          <img
                                src={logo}
                                alt="QeuBox Logo"
                                className="w-100 h-100"
                                />
                            <h1 className='text-color'>QEU BOX</h1>

                    </div>  */}

                    {/* Dynamic Food Image */}
                    {/* <div className="relative h-full transform transition-transform duration-1000 ease-out">
                        {foodImages.map((image, index) => (
                            <div
                                key={image.src}
                                className={`
                                    absolute inset-0 transition-opacity duration-3000
                                    ${currentImageIndex === index ? 'opacity-100' : 'opacity-0'}
                                `}
                            >
                                <img
                                    src={image.image || getRandomImage()}
                                    alt={image.name || "Random Image"}
                                    className="w-full h-48 object-cover transition-transform duration-1000 hover:scale-110"
                                />
                                <img
                                    src={image.image || getRandomImage()}
                                    alt={image.name || "Random Image"}
                                    className="w-full h-48 object-cover transition-transform duration-1000 hover:scale-110"
                                />
                                <img
                                    src={image.image || getRandomImage()}
                                    alt={image.name || "Random Image"}
                                    className="w-full h-48 object-cover transition-transform duration-1000 hover:scale-110"
                                />
                                <img
                                    src={image.image || getRandomImage()}
                                    alt={image.name || "Random Image"}
                                    className="w-full h-48 object-cover transition-transform duration-1000 hover:scale-110"
                                />
                            </div>
                        ))}
                    </div> */}

                    {/* Image Navigation Dots */}
                    {/* <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center space-x-2">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <button
                                key={index}
                                className={`w-2 h-2 rounded-full transition-all duration-300 
                ${index === currentImageIndex ? 'bg-white w-6' : 'bg-white/50'}`}
                                onClick={() => setCurrentImageIndex(index)}
                            />
                        ))}
                    </div> */}

                </div> 

                {/* Content Panel */}
                <div className="flex-1 flex flex-col bg-white">
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-500 hover:text-color 
                                 transition-all duration-200 p-2 rounded-full 
                                 hover:bg-red-50 hover:scale-110 z-50"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {/* Header */}
                    <div className="border-b border-gray-100/80">
                        {title && (
                            <h2 className="text-xl ml-8 pt-4 pb-2 text-gray-800 tracking-tight">
                                {title}
                            </h2>
                        )}
                        {subtitle && (
                            <p className="ml-8 pb-4 text-gray-600">{subtitle}</p>
                        )}
                    </div>

                    {/* Content */}
                    <div className="p-4">
                        {children}
                    </div>

                    {/* Footer */}
                    {footer && (
                        <div className="p-4">
                            {footer}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AnimatedModal;




// import React, { useEffect, useRef, useState, ReactNode } from 'react';
// import { X } from 'lucide-react';
// import '../App.css';

// interface FoodImage {
//   src: string;
//   alt: string;
// }

// interface AnimatedModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   children: ReactNode;
//   title?: React.ReactNode;
//   subtitle?: string;
//   foodImages?: FoodImage[];  // Array of your custom food images
//   type?: 'default' | 'warning' | 'success' | 'error' | 'info';
//   size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'custom' | 'full';
//   className?: string;
//   header?: ReactNode;
//   footer?: ReactNode;
// }

// // Default placeholder images (replace these with your actual images)
// const FoodImages = [
// ];
// const style = `
// @keyframes blob {
//   0% {
//     transform: translate(0px, 0px) scale(1);
//   }
//   33% {
//     transform: translate(30px, -50px) scale(1.1);
//   }
//   66% {
//     transform: translate(-20px, 20px) scale(0.9);
//   }
//   100% {
//     transform: translate(0px, 0px) scale(1);
//   }
// }

// @keyframes pulse {
//   0% {
//     transform: scale(0.95);
//     box-shadow: 0 0 0 0 rgba(147, 51, 234, 0.7);
//   }
  
//   70% {
//     transform: scale(1);
//     box-shadow: 0 0 0 10px rgba(147, 51, 234, 0);
//   }
  
//   100% {
//     transform: scale(0.95);
//     box-shadow: 0 0 0 0 rgba(147, 51, 234, 0);
//   }
// }

// .animate-blob {
//   animation: blob 7s infinite;
// }

// .animation-delay-2000 {
//   animation-delay: 2s;
// }

// .animation-delay-4000 {
//   animation-delay: 4s;
// }

// .animate-pulse-custom {
//   animation: pulse 2s infinite;
// }

// @keyframes float {
//   0% { transform: translateY(0px) rotate(0deg); }
//   50% { transform: translateY(-20px) rotate(5deg); }
//   100% { transform: translateY(0px) rotate(0deg); }
// }

// .float-animation {
//   animation: float 6s ease-in-out infinite;
// }

// .float-animation-delay-1 {
//   animation-delay: 1s;
// }

// .float-animation-delay-2 {
//   animation-delay: 2s;
// }

// .float-animation-delay-3 {
//   animation-delay: 3s;
// }

// @keyframes gradientFlow {
//   0% { background-position: 0% 50%; }
//   50% { background-position: 100% 50%; }
//   100% { background-position: 0% 50%; }
// }

// @keyframes sparkle {
//   0%, 100% { opacity: 0; }
//   50% { opacity: 1; }
// }

// .sparkle {
//   animation: sparkle 2s ease-in-out infinite;
// }

// .sparkle-delay-1 { animation-delay: 0.5s; }
// .sparkle-delay-2 { animation-delay: 1s; }
// .sparkle-delay-3 { animation-delay: 1.5s; }
// `;

// export const AnimatedModal: React.FC<AnimatedModalProps> = ({
//   isOpen,
//   onClose,
//   children,
//   title,
//   subtitle,
//   foodImages = FoodImages,
//   size = 'md',
//   footer
// }) => {
//   const [isVisible, setIsVisible] = useState(false);
//   const [animationPhase, setAnimationPhase] = useState(0);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [isImageLoading, setIsImageLoading] = useState(true);
//   const modalRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     if (isOpen) {
//       setIsVisible(true);
//       document.body.style.overflow = 'hidden';
//       setTimeout(() => setAnimationPhase(1), 50);
//       setTimeout(() => setAnimationPhase(2), 200);
//     } else {
//       setAnimationPhase(0);
//       document.body.style.overflow = 'unset';
//       setTimeout(() => setIsVisible(false), 300);
//     }
//   }, [isOpen]);

//   useEffect(() => {
//     if (isVisible) {
//       const interval = setInterval(() => {
//         setCurrentImageIndex((prev) => (prev + 1) % foodImages.length);
//       }, 2000);
//       return () => clearInterval(interval);
//     }
//   }, [isVisible, foodImages.length]);

//   // const handleImageLoad = () => {
//   //     setIsImageLoading(false);
//   // };
//   if (!isVisible) return null;
//   const getRandomImage = () => {
//     const randomIndex = Math.floor(Math.random() * FoodImages.length);
//     return FoodImages[randomIndex];
//   };
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
//       {/* Backdrop with elegant blur effect */}
//       <div
//         className={`
//                     fixed inset-0 bg-black/30 backdrop-blur-md transition-opacity duration-500 pointer-events-none
//                     ${animationPhase > 0 ? 'opacity-100' : 'opacity-0'}
//                 `}
//         onClick={onClose}
//       />

//       {/* Modal Container */}
//       <div
//         ref={modalRef}
//         className={`
//                      relative w-full 
//     ${size === 'sm' ? 'max-w-sm' : ''}
//     ${size === 'md' ? 'max-w-md' : ''}
//     ${size === 'lg' ? 'max-w-lg' : ''}
//     ${size === 'xl' ? 'max-w-xl' : ''}
//     ${size === '2xl' ? 'max-w-2xl' : ''}
//     ${size === 'custom' ? 'max-w-[calc(60%-8rem)]' : ''}  
//     ${size === 'full' ? 'w-full' : ''}
                                                                                
//                 flex  rounded-lg shadow-2xl overflow-hidden
//                     transition-all duration-500 ease-out
//                     ${animationPhase > 0 ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
//                 `}
//       >
//         {/* Decorative Side Panel with Image */}
//         <style>{style}</style>
//         <div className={`
//     hidden lg:block lg:w-1/3 
//     relative 
//     bg-red-300
//     transition-all duration-700 ease-out
//     ${animationPhase > 1 ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}
// `}>

//           <div className="absolute inset-0 " />

//           {/* Floating Food Elements */}
//           <div className="absolute top-10 left-10 opacity-20 float-animation">
//             <span className="text-6xl" style={{ color: 'white' }}>🍕</span>
//           </div>
//           <div className="absolute top-20 right-1/4 opacity-20 float-animation float-animation-delay-3">
//             <span className="text-6xl" style={{ color: 'white' }}>🍦</span>
//           </div>
//           <div className="absolute top-48 right-40 opacity-20 float-animation float-animation-delay-1">
//             <span className="text-6xl" style={{ color: 'white' }}>🍔</span>
//           </div>
//           <div className="absolute top-64 right-1/4 opacity-20 float-animation float-animation-delay-3">
//             <span className="text-6xl" style={{ color: 'white' }}>🌮</span>
//           </div>
//           <div className="absolute top-1/2 left-10 opacity-20 float-animation float-animation-delay-1">
//             <span className="text-6xl" style={{ color: 'white' }}>🍣</span>
//           </div>
//           <div className="absolute bottom-52 left-36 opacity-20 float-animation float-animation-delay-2">
//             <span className="text-6xl" style={{ color: 'white' }}>🍜</span>
//           </div>
//           <div className="absolute bottom-32 right-40 opacity-20 float-animation float-animation-delay-2">
//             <span className="text-6xl" style={{ color: 'white' }}>🥗</span>
//           </div>
//           <div className="absolute bottom-12 right-16 opacity-20 float-animation float-animation-delay-5">
//             <span className="text-6xl" style={{ color: 'white' }}>🍟</span>
//           </div>
//           {/* Sparkle Effects */}
//           <div className="absolute inset-0">
//             <div className="absolute h-2 w-2 bg-yellow-300/40 rounded-full top-1/4 left-1/4 sparkle" />
//             <div className="absolute h-2 w-2 bg-orange-300/40 rounded-full top-1/3 right-1/3 sparkle sparkle-delay-1" />
//             <div className="absolute h-2 w-2 bg-red-300/40 rounded-full bottom-1/4 right-1/4 sparkle sparkle-delay-2" />
//             <div className="absolute h-2 w-2 bg-pink-300/40 rounded-full bottom-1/3 left-1/3 sparkle sparkle-delay-3" />
//           </div>


//           {/* Pattern Overlay */}
//           <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml,%3Csvg width='20' height='20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h20v20H0z' fill='none'/%3E%3Cpath d='M10 10l5-5M10 10l-5 5M10 10l5 5M10 10l-5-5' stroke='%23000' stroke-width='0.5'/%3E%3C/svg%3E')] bg-repeat" />
//         </div>

//         {/* Content Panel */}
//         <div className="flex-1 flex flex-col bg-white">
//           {/* Close Button */}
//           <button
//             onClick={onClose}
//             className="absolute top-4 right-4 text-gray-500 hover:text-color 
//                                  transition-all duration-200 p-2 rounded-full 
//                                  hover:bg-red-50 hover:scale-110 z-50"
//           >
//             <X className="w-5 h-5" />
//           </button>

//           {/* Header */}
//           <div className="border-b border-gray-100/80">
//             {title && (
//               <h2 className="text-xl ml-8 pt-4 pb-2 text-gray-800 tracking-tight">
//                 {title}
//               </h2>
//             )}
//             {subtitle && (
//               <p className="ml-8 pb-4 text-gray-600">{subtitle}</p>
//             )}
//           </div>

//           {/* Content */}
//           <div className="p-4">
//             {children}
//           </div>

//           {/* Footer */}
//           {footer && (
//             <div className="p-4 border-t border-gray-100/80">
//               {footer}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AnimatedModal;