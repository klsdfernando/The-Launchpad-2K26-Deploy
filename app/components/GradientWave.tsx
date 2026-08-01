"use client";

const GradientWave: React.FC<{ top: boolean, invert: boolean }> = ({top = "false", invert = "false"}) => {

    return(
        <div className="absolute inset-0 z-0 pointer-events-none">
        <svg 
          className={`absolute ${(top == true) ? 'top-0' : 'bottom-0'} ${(invert == true) ? '-scale-y-100' : 'scale-y-100'} origin-center w-full h-auto min-h-[100px] md:min-h-[200px]`} 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d7cbef" stopOpacity="0.15" /> {/* Indigo */}
              <stop offset="100%" stopColor="#9d74ef" stopOpacity="0.15" /> {/* Purple */}
            </linearGradient>
          </defs>
          <path
            fill="url(#wave-gradient)" 
            d="M0,160L48,170.7C96,181,192,203,288,197.3C384,192,480,160,576,160C672,160,768,192,864,208C960,224,1056,224,1152,202.7C1248,181,1344,139,1392,117.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          >
          </path>
        </svg>
      </div>
    );
}

export default GradientWave;