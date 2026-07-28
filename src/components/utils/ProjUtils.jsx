import React, { useState, useEffect } from 'react';
import { Github, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import healthLogo from './health.png'
import foodLogo from './food.png'
import disLogo from './dis.png'
import chatLogo from './chat.png'
import ticketLogo from './ticket.png'
import predumeLogo from './predume.png'

export const projects = [
    {
      title: 'Health Care Application',
      description: 'Full-stack health care solution with React frontend and Node.js backend',
      tech: ['React', 'Node.js', 'MongoDB'],
      image: healthLogo,
      github: 'https://github.com/Arunanshu655/HealthCare',
      live: '#'
    },
    {
      title: 'Disaster Management App',
      description: 'Disaster management platform designed to monitor, predict, and respond to natural and human-made disasters',
      tech: ['React', 'Firebase', 'Redux','Node.js'],
      image: disLogo,
      github: 'https://github.com/Arunanshu655/DRAIS',
      live: 'drais.vercel.app'
    },
    {
      title: 'Predume ',
      description: 'Finds the best suit for resume',
      tech: ['Flask', 'nltk', 'PYPDF2','docx'],
      image: predumeLogo,
      github: "https://github.com/Arunanshu655/Predume",
      live: 'https://predume.vercel.app/'
    },
    {
      title: 'Food Chat Bot',
      description: 'Intelligent chatbot using natural language processing and machine learning to recive and monitor orders',
      tech: ['DialogFlow','Python', 'TensorFlow', 'Flask', 'NLP'],
      image: foodLogo,
      github: 'https://github.com/Arunanshu655/Food-Chat-Bot',
      live: '#'
    },
    {
      title: 'Decentralized Ticketing application',
      description: 'Exclusive web 3.0 based ticketing platform',
      tech: ['Solidity','Avalanche testnet', 'React'],
      image: ticketLogo,
      github: 'https://github.com/Arunanshu655/Decentralized-Ticketing-System',
      live: '#'
    },
    {
      title: 'Real Time Chat App',
      description: 'Peer to peer chatting application using websocket technology',
      tech: ['Websocket','SpringBoot','Thymeleaf'],
      image: chatLogo,
      github: import.meta.env.CHAT,
      live: '#'
    }
  ];