import type { LucideIcon } from 'lucide-react';
import { Code2, Server, Network, ShieldCheck, BrainCircuit, Gamepad2, Cpu } from 'lucide-react';

export interface SkillGroup { label: string; items: string[] }
export interface ArsenalCategory { number: string; title: string; description: string; icon: LucideIcon; groups: SkillGroup[] }

export const navigation = [
  { id: 'home', label: 'HOME', number: '00' },
  { id: 'about', label: 'ABOUT', number: '01' },
  { id: 'arsenal', label: 'ARSENAL', number: '02' },
  { id: 'exploring', label: 'EXPLORING', number: '03' },
  { id: 'evolving', label: 'EVOLVING', number: '04' },
  { id: 'contact', label: 'CONTACT', number: '05' },
];

export const arsenal: ArsenalCategory[] = [
  { number: '01', title: 'Development', description: 'From the browser to the runtime, data layer, and application logic.', icon: Code2, groups: [
    { label: 'LANGUAGES & FORMATS', items: ['HTML','CSS','SCSS','JavaScript','TypeScript','Python','C','C#','SQL','JSON','Bash'] },
    { label: 'FRAMEWORKS & RUNTIME', items: ['React','Vite','Node.js'] },
    { label: 'DATABASES', items: ['MySQL','SQLite'] },
    { label: 'DEVELOPMENT TECHNOLOGIES', items: ['Webhooks','WebSocket','Git'] },
  ]},
  { number: '02', title: 'Systems Administration & DevOps', description: 'Operating systems, server environments, automation, and operations.', icon: Server, groups: [
    { label: 'OPERATING SYSTEMS', items: ['Linux','Arch Linux','Ubuntu'] },
    { label: 'INFRASTRUCTURE', items: ['SSH','SSH Keys','Nginx','Caddy','Docker','Docker Compose','systemd','systemd timers'] },
    { label: 'AUTOMATION & DEPLOYMENT', items: ['CI/CD','GitHub Actions','GitLab CI','Bash scripting','Bash / Zsh'] },
    { label: 'SECURITY & CONFIGURATION', items: ['SSL/TLS','UFW','iptables','nftables','User and permission management','Environment variables','File systems'] },
    { label: 'OPERATIONS', items: ['Server monitoring','Logging','Cloudflare'] },
  ]},
  { number: '03', title: 'Networking & Proxy Infrastructure', description: 'Protocols, connectivity, tunneling, and proxy infrastructure.', icon: Network, groups: [
    { label: 'NETWORKING FUNDAMENTALS', items: ['TCP/IP','OSI Model','DNS','DHCP','NAT','VLAN','Routing','Firewall configuration'] },
    { label: 'VPN & TUNNELING', items: ['VPN','Proxy infrastructure','WireGuard','OpenVPN'] },
    { label: 'PROXY PROTOCOLS', items: ['VLESS','XHTTP','REALITY'] },
    { label: 'PRACTICAL AREAS', items: ['VLESS server configuration','Client and server configurations','Proxy infrastructure deployment','Tunneling and transport protocols','TLS configuration','VPN and network restriction circumvention technologies'] },
  ]},
  { number: '04', title: 'Cybersecurity', description: 'An emerging field of study, approached through fundamentals and authorized testing.', icon: ShieldCheck, groups: [
    { label: 'FOUNDATIONS & TESTING', items: ['Cybersecurity fundamentals','Information security','Basic penetration testing','Nmap','SQL Injection','XSS','CORS','Security Auditing','Threat Modeling','Linux Hardening','Testing and securing personal projects'] },
  ]},
  { number: '05', title: 'AI & Local LLM', description: 'Local inference, model deployment, experimentation, and AI tooling.', icon: BrainCircuit, groups: [
    { label: 'TOOLS & ECOSYSTEM', items: ['Ollama','llama.cpp','LM Studio','Open WebUI','GGUF','Hugging Face','CUDA'] },
    { label: 'IMPLEMENTATION', items: ['GPU Offloading','Python Automation','AI Agents','Local LLM deployment','Local inference configuration'] },
  ]},
  { number: '06', title: 'Game Development', description: 'Gameplay systems, mechanics, scripting, and technical implementation.', icon: Gamepad2, groups: [
    { label: 'ENGINE & PROGRAMMING', items: ['Unity Engine','C# Scripting','Game Logic','State Machines','Unity Physics','Unity UI','Shader Graph','Git for Game Projects'] },
  ]},
  { number: '07', title: 'Hardware & Electronics', description: 'Hands-on work with computers, components, firmware, and microcontrollers.', icon: Cpu, groups: [
    { label: 'PRACTICAL WORK', items: ['PC Assembly','Component Selection','PC Diagnostics','BIOS / UEFI','CPU / GPU Overclocking','Arduino','Microcontrollers'] },
  ]},
];

export const practicalDirections = ['Website development','Game development','Programming gameplay mechanics','Basic UI implementation','PC assembly and configuration','System administration','Server infrastructure configuration'];
export const exploring = [
  { number:'01', title:'Cybersecurity & Information Security', description:'Exploring security principles, vulnerability testing, system protection, and ways to make personal projects more resilient.', tags:['SECURITY PRINCIPLES','VULNERABILITY TESTING','HARDENING'], type:'security' },
  { number:'02', title:'Artificial Intelligence & Neural Networks', description:'Experimenting with neural networks, local language models, inference systems, AI tooling, and agent-based workflows.', tags:['LOCAL LLM','INFERENCE','AI AGENTS'], type:'ai' },
];
export const evolving = [
  { title:'Software Development & Architecture', description:'Improving programming practices, software development workflows, and the ability to build thoughtful technical solutions.', tags:'PROGRAMMING · ARCHITECTURE · SOFTWARE PRACTICE' },
  { title:'Systems & Infrastructure Engineering', description:'Going deeper into Linux, server administration, DevOps, automation, and infrastructure management.', tags:'LINUX · SERVERS · DEVOPS · AUTOMATION' },
  { title:'Networking & Proxy Infrastructure', description:'Refining knowledge of network configuration, tunneling, proxy systems, and reliable infrastructure.', tags:'NETWORKING · TUNNELING · PROXY SYSTEMS' },
  { title:'Game Development', description:'Continuing to explore Unity, C#, game logic, mechanics, and the technical side of interactive experiences.', tags:'UNITY · C# · GAME LOGIC · MECHANICS' },
];
export const links = { telegram:'https://t.me/buran436', email:'catplanet436@gmail.com', github:'https://github.com/catplanet436', steam:'https://steamcommunity.com/id/FreePurryForn/' };
