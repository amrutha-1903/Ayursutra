import React, { useState } from 'react';
import { Progress } from './ui/progress';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BodyProgressMapProps {
  progress: Record<string, number>;
}

interface BodyPart {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

const bodyParts: BodyPart[] = [
  //{ id: 'head', name: 'Head & Neck', x: 45, y: 5, width: 10, height: 15 },
  { id: 'neck', name: 'Neck', x: 47, y: 18, width: 6, height: 8 },
  //{ id: 'leftArm', name: 'Left Arm', x: 25, y: 25, width: 8, height: 25 },
  { id: 'rightArm', name: 'Right Arm', x: 67, y: 25, width: 8, height: 25 },
  //{ id: 'chest', name: 'Chest & Torso', x: 40, y: 25, width: 20, height: 30 },
  { id: 'back', name: 'Back', x: 40, y: 25, width: 20, height: 30 },
  { id: 'leftLeg', name: 'Left Leg', x: 42, y: 55, width: 8, height: 40 },
  // { id: 'rightLeg', name: 'Right Leg', x: 50, y: 55, width: 8, height: 40 }
];

export function BodyProgressMap({ progress }: BodyProgressMapProps) {
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);

  const getProgressColor = (value: number) => {
    if (value >= 80) return '#10b981'; // green
    if (value >= 60) return '#f59e0b'; // yellow
    if (value >= 40) return '#f97316'; // orange
    return '#ef4444'; // red
  };

  const getProgressLevel = (value: number) => {
    if (value >= 80) return 'Excellent';
    if (value >= 60) return 'Good';
    if (value >= 40) return 'Fair';
    return 'Needs Attention';
  };

  return (
    <div className="space-y-6">
      <div className="relative bg-gradient-to-br from-gray-50 via-blue-50 to-green-50 rounded-2xl p-6 overflow-hidden">
        {/* Human Body Container */}
        <div className="relative w-full h-96 mx-auto flex items-center justify-center">
          {/* Medical Style Human Body Outline */}
          <img src="/outline body.jpg" alt="Human Body" className="h-full w-auto" />

          
          {/* Treatment Indicators Overlay */}
          <div className="absolute inset-0">
            <svg viewBox="0 0 200 300" className="w-full h-full">
              <defs>
                {/* Treatment energy glow */}
                <filter id="energyGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge> 
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
                
                {/* Holographic effect */}
                <filter id="hologram" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="2" result="blur"/>
                  <feColorMatrix values="0 1 1 0 0  0 0 1 0 0  1 0 1 0 0  0 0 0 1 0"/>
                </filter>
              </defs>
              
              {/* Treatment indicators positioned on wireframe body */}
              {bodyParts.map((part, _index) => {
                const progressValue = progress[part.id] || 0;
                const isActive = hoveredPart === part.id || selectedPart === part.id;
                const hasActiveTreatment = progressValue > 0;
                
                if (!hasActiveTreatment) return null;
                
                // Map body parts to positions on the human body
                const bodyPositions = {
                  //head: { x: 100, y: 30 },
                  neck: { x: 100, y: 55 },
                  //leftArm: { x: 50, y: 100 },
                  rightArm: { x: 150, y: 100 },
                  //chest: { x: 100, y: 95 },
                  back: { x: 100, y: 105 },
                  leftLeg: { x: 85, y: 230 },
                  //rightLeg: { x: 115, y: 230 }
                };
                
                const pos = bodyPositions[part.id] || { x: 100, y: 150 };
                
                return (
                  <g key={part.id}>
                    {/* Outer energy pulse - larger radius */}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="18"
                      fill="none"
                      stroke={getProgressColor(progressValue)}
                      strokeWidth="1"
                      opacity="0.3"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredPart(part.id)}
                      onMouseLeave={() => setHoveredPart(null)}
                      onClick={() => setSelectedPart(selectedPart === part.id ? null : part.id)}
                    >
                      <animate 
                        attributeName="r" 
                        values="18;25;18" 
                        dur="3s" 
                        repeatCount="indefinite"
                      />
                      <animate 
                        attributeName="opacity" 
                        values="0.3;0.1;0.3" 
                        dur="3s" 
                        repeatCount="indefinite"
                      />
                    </circle>
                    
                    {/* Middle energy pulse */}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="12"
                      fill="none"
                      stroke={getProgressColor(progressValue)}
                      strokeWidth="1.5"
                      opacity="0.5"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredPart(part.id)}
                      onMouseLeave={() => setHoveredPart(null)}
                      onClick={() => setSelectedPart(selectedPart === part.id ? null : part.id)}
                    >
                      <animate 
                        attributeName="r" 
                        values="12;16;12" 
                        dur="2.5s" 
                        repeatCount="indefinite"
                        begin="0.5s"
                      />
                      <animate 
                        attributeName="opacity" 
                        values="0.5;0.2;0.5" 
                        dur="2.5s" 
                        repeatCount="indefinite"
                        begin="0.5s"
                      />
                    </circle>
                    
                    {/* Central treatment indicator */}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="8"
                      fill={getProgressColor(progressValue)}
                      opacity={isActive ? 1 : 0.9}
                      filter="url(#energyGlow)"
                      className="cursor-pointer transform-gpu"
                      onMouseEnter={() => setHoveredPart(part.id)}
                      onMouseLeave={() => setHoveredPart(null)}
                      onClick={() => setSelectedPart(selectedPart === part.id ? null : part.id)}
                    >
                      <animate 
                        attributeName="r" 
                        values="8;10;8" 
                        dur="2s" 
                        repeatCount="indefinite"
                      />
                      <animateTransform
                        attributeName="transform"
                        type="scale"
                        values="1;1.2;1"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </circle>
                    
                    {/* Progress arc - larger for visibility */}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="12"
                      fill="none"
                      stroke={getProgressColor(progressValue)}
                      strokeWidth="3"
                      strokeDasharray={`${(progressValue/100) * 75.4} 75.4`}
                      opacity={isActive ? 1 : 0.8}
                      className="cursor-pointer transition-all duration-500"
                      onMouseEnter={() => setHoveredPart(part.id)}
                      onMouseLeave={() => setHoveredPart(null)}
                      onClick={() => setSelectedPart(selectedPart === part.id ? null : part.id)}
                      transform={`rotate(-90 ${pos.x} ${pos.y})`}
                      strokeLinecap="round"
                      filter="url(#hologram)"
                    />
                    
                    {/* Progress percentage text - larger and more visible */}
                    <text
                      x={pos.x}
                      y={pos.y + 3}
                      textAnchor="middle"
                      fontSize="10"
                      fill="white"
                      className="cursor-pointer pointer-events-none select-none"
                      style={{ 
                        textShadow: '2px 2px 4px rgba(0,0,0,0.9)',
                        filter: 'drop-shadow(0 0 3px rgba(255,255,255,0.5))'
                      }}
                    >
                      {progressValue}%
                    </text>
                    
                    {/* Enhanced active state effects */}
                    {isActive && (
                      <>
                        {/* Outer glow ring */}
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r="20"
                          fill="none"
                          stroke={getProgressColor(progressValue)}
                          strokeWidth="1"
                          opacity="0.4"
                          filter="url(#energyGlow)"
                        >
                          <animate 
                            attributeName="r" 
                            values="20;28;20" 
                            dur="1.5s" 
                            repeatCount="indefinite"
                          />
                        </circle>
                        
                        {/* Holographic sparkle effect */}
                        <g opacity="0.8">
                          <circle cx={pos.x + 12} cy={pos.y - 12} r="1.5" fill="#00ffff">
                            <animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite" begin="0s"/>
                          </circle>
                          <circle cx={pos.x - 12} cy={pos.y + 12} r="1.5" fill="#ff00ff">
                            <animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite" begin="0.3s"/>
                          </circle>
                          <circle cx={pos.x + 12} cy={pos.y + 12} r="1.5" fill="#ffff00">
                            <animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite" begin="0.6s"/>
                          </circle>
                          <circle cx={pos.x - 12} cy={pos.y - 12} r="1.5" fill="#00ff00">
                            <animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite" begin="0.9s"/>
                          </circle>
                        </g>
                        
                        {/* Active state energy waves */}
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r="15"
                          fill="none"
                          stroke="url(#energyGlow)"
                          strokeWidth="0.5"
                          opacity="0.6"
                        >
                          <animate 
                            attributeName="r" 
                            values="15;25;15" 
                            dur="1s" 
                            repeatCount="indefinite"
                          />
                          <animate 
                            attributeName="opacity" 
                            values="0.6;0.1;0.6" 
                            dur="1s" 
                            repeatCount="indefinite"
                          />
                        </circle>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Enhanced natural tooltip */}
        {hoveredPart && (
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm border border-green-200 shadow-xl rounded-xl p-4 text-sm z-10 min-w-56 transform transition-all duration-200"
               style={{ boxShadow: '0 0 20px rgba(34, 197, 94, 0.2), inset 0 0 20px rgba(34, 197, 94, 0.05)' }}>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full animate-pulse" 
                  style={{ 
                    backgroundColor: getProgressColor(progress[hoveredPart] || 0),
                    boxShadow: `0 0 8px ${getProgressColor(progress[hoveredPart] || 0)}`
                  }}
                ></div>
                <h5 className="font-medium text-gray-800">
                  {bodyParts.find(p => p.id === hoveredPart)?.name}
                </h5>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Treatment Progress:</span>
                  <span 
                    className="font-bold text-lg" 
                    style={{ 
                      color: getProgressColor(progress[hoveredPart] || 0)
                    }}
                  >
                    {progress[hoveredPart] || 0}%
                  </span>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-300 animate-pulse"
                    style={{ 
                      width: `${progress[hoveredPart] || 0}%`,
                      backgroundColor: getProgressColor(progress[hoveredPart] || 0)
                    }}
                  ></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className="font-medium text-gray-800 px-2 py-1 bg-green-100 rounded-full text-xs border border-green-300">
                    {getProgressLevel(progress[hoveredPart] || 0)}
                  </span>
                </div>
              </div>
              
              <div className="pt-2 border-t border-green-200">
                <p className="text-xs text-green-600 flex items-center space-x-1">
                  <span>🌿</span>
                  <span>Click for detailed healing progress</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-4 text-sm">
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span>Needs Attention</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-orange-500 rounded"></div>
          <span>Fair</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
          <span>Good</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span>Excellent</span>
        </div>
      </div>



      {/* Selected Part Details */}
      {selectedPart && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <h4 className="font-medium mb-2">
              {bodyParts.find(p => p.id === selectedPart)?.name} Progress Details
            </h4>
            <div className="space-y-2 text-sm">
              <p><strong>Current Progress:</strong> {progress[selectedPart] || 0}%</p>
              <p><strong>Status:</strong> {getProgressLevel(progress[selectedPart] || 0)}</p>
              <p><strong>Last Updated:</strong> 2 days ago</p>
              <p><strong>Recommended Actions:</strong> Continue current therapy regimen, maintain diet plan</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}