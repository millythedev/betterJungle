import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChampionCard } from "@/components/ChampionCard";
import { championsData } from "@/data/championsData";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const Index = () => {
  const champions = championsData;

  return (
    <div className="min-h-screen noxian-gradient text-white">
      <div className="container mx-auto px-4 py-12">
        <motion.h1 
          className="text-5xl font-bold text-center mb-4 noxian-gold-text"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          BetterJungle
        </motion.h1>
        
        <motion.p 
          className="text-xl text-center text-red-200 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          My personal favorite jungle champions and their optimal builds (bc blitz EATS CPU)
        </motion.p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {champions.map((champion, index) => (
            <motion.div
              key={champion.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link to={`/champion/${champion.id}`}>
                      <ChampionCard id={champion.id} name={champion.name} title={champion.title} image={champion.image} description={champion.description} />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent className="noxian-card border-red-700">
                    <div className="max-w-md">
                      <p className="font-semibold noxian-gold-text">{champion.name}: {champion.title}</p>
                      <p className="text-sm text-gray-200">{champion.description}</p>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
