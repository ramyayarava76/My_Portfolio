// Portfolio data - Ramya Yarava
export const personalInfo = {
  name: 'Ramya Yarava',
  title: 'Senior Network Engineer',
  tagline: 'Network Infrastructure | Cloud Networking | Security',
  description: 'Senior Network Engineer with 5+ years of experience maintaining and optimizing enterprise and cloud network environments across banking, healthcare, and aviation domains.',
  email: 'ramyay0499@gmail.com',
  phone: '+1 203-993-2626',
  location: 'Open to relocate',
  experience: '5+ years',
  education: "Master's in Information Security",
  university: 'Kennesaw State University, Atlanta, USA',
  graduationDate: 'December 2024'
}

export const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/ramyasree-yarava',
    icon: 'linkedin'
  },
  {
    name: 'Email',
    url: 'mailto:ramyay0499@gmail.com',
    icon: 'email'
  }
]

export const experience = [
  {
    company: 'State Street Bank',
    location: 'Boston, MA',
    position: 'Senior Network Engineer',
    duration: 'March 2024 – Present',
    highlights: [
      'Maintained and optimized AWS production network infrastructure supporting 1000+ users',
      'Diagnosed AWS VPC routing inconsistencies, NAT gateway failures, and security group misconfigurations',
      'Tuned Palo Alto firewall policies and NAT configurations to reduce connection drops',
      'Performed packet-level analysis using Wireshark and tcpdump to isolate latency spikes',
      'Supported Cisco AnyConnect and GlobalProtect VPN access for 1000+ concurrent users',
      'Worked within PCI-DSS aligned environments maintaining compliance'
    ],
    technologies: ['AWS', 'Palo Alto', 'Cisco AnyConnect', 'Splunk', 'Wireshark']
  },
  {
    company: 'Apollo Healthcare',
    location: 'Long Beach, CA',
    position: 'Network Engineer',
    duration: 'December 2021 – November 2022',
    highlights: [
      'Managed network connectivity across 10+ hospital locations supporting 2000+ users',
      'Diagnosed Azure VNet peering issues, NSG rule conflicts, and hybrid routing inconsistencies',
      'Maintained firewall rule sets across Cisco ASA, Palo Alto, and Fortinet',
      'Implemented network segmentation for sensitive systems such as EMR and diagnostics',
      'Monitored network activity using IBM QRadar and SNMP tools',
      'Troubleshot LAN/WAN latency, packet drops, and intermittent outages'
    ],
    technologies: ['Azure', 'Cisco ASA', 'Palo Alto', 'Fortinet', 'IBM QRadar']
  },
  {
    company: 'Spirit Airlines',
    location: 'Chicago, IL',
    position: 'Junior Network Security Engineer',
    duration: 'January 2019 – December 2021',
    highlights: [
      'Supported WAN/LAN connectivity across distributed airport locations',
      'Configured and maintained Cisco ASA firewalls, ACLs, and IPsec VPN tunnels',
      'Diagnosed VPN tunnel instability, encryption mismatches, and routing issues',
      'Performed Layer 2 and Layer 3 troubleshooting including VLAN inconsistencies',
      'Resolved real-time connectivity issues affecting check-in systems and scheduling platforms'
    ],
    technologies: ['Cisco ASA', 'IPsec VPN', 'WAN/LAN', 'SNMP']
  }
]

export const skills = {
  networking: ['TCP/IP', 'DNS', 'DHCP', 'VLANs', 'STP', 'OSPF', 'BGP', 'Subnetting', 'QoS', 'Network Segmentation'],
  firewalls: ['Palo Alto Networks', 'Cisco ASA', 'Fortinet FortiGate', 'Check Point', 'NAT', 'ACLs', 'Firewall Policy Management'],
  vpn: ['IPsec VPN', 'SSL VPN', 'Site-to-Site VPN', 'Remote Access VPN', 'Cisco AnyConnect', 'Palo Alto GlobalProtect'],
  cloudNetworking: ['AWS VPC', 'Security Groups', 'NAT Gateway', 'Transit Gateway', 'Azure VNets', 'NSGs', 'Hybrid Connectivity'],
  monitoring: ['Splunk', 'Wireshark', 'tcpdump', 'IBM QRadar', 'SNMP', 'NetFlow'],
  security: ['Active Directory', 'RADIUS', 'TACACS+', 'PCI-DSS', 'HIPAA', 'NIST', 'SOX'],
  scripting: ['Python', 'Bash']
}

export const certifications = [
  'PCI-DSS Compliance Experience',
  'HIPAA Compliance Experience',
  'NIST Framework Experience'
]
