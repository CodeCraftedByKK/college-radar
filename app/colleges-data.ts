export type CollegeType = "iit" | "nit" | "iiit" | "state" | "private";

export interface College {
  college_id: string;
  name: string;
  short_name: string;
  type: CollegeType;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  branches: string;
}

// Placeholder data. Later this will come from Supabase (colleges table).
export const COLLEGES: College[] = [


    // Assam
  { college_id: "IITG001", name: "IIT Guwahati", short_name: "IIT Guwahati", type: "iit", city: "Guwahati", state: "Assam", latitude: 26.1878, longitude: 91.6919, branches: "CSE, ECE, ME" },
  { college_id: "NITSC001", name: "NIT Silchar", short_name: "NIT Silchar", type: "nit", city: "Silchar", state: "Assam", latitude: 24.7539, longitude: 92.7997, branches: "CSE, ECE, EEE, ME" },
  { college_id: "IIITG001", name: "IIIT Guwahati", short_name: "IIIT Guwahati", type: "iiit", city: "Guwahati", state: "Assam", latitude: 26.1445, longitude: 91.7362, branches: "CSE, ECE" },
  { college_id: "TU001", name: "Tezpur University", short_name: "Tezpur Univ", type: "state", city: "Tezpur", state: "Assam", latitude: 26.6333, longitude: 92.8000, branches: "CSE, ECE, ME" },
  { college_id: "AEC001", name: "Assam Engineering College", short_name: "AEC", type: "state", city: "Guwahati", state: "Assam", latitude: 26.1880, longitude: 91.7000, branches: "CSE, ECE, ME, Civil" },
  { college_id: "JEC001", name: "Jorhat Engineering College", short_name: "JEC", type: "state", city: "Jorhat", state: "Assam", latitude: 26.7465, longitude: 94.2026, branches: "CSE, ECE, ME, Civil" },
  { college_id: "CITK001", name: "Central Institute of Technology Kokrajhar", short_name: "CIT Kokrajhar", type: "state", city: "Kokrajhar", state: "Assam", latitude: 26.4000, longitude: 90.2667, branches: "CSE, ECE, ME" },
  { college_id: "ADTU001", name: "Assam Down Town University", short_name: "ADTU", type: "private", city: "Guwahati", state: "Assam", latitude: 26.1500, longitude: 91.7000, branches: "Engineering" },


  // Bihar

   { college_id: "IITP001", name: "IIT Patna", short_name: "IIT Patna", type: "iit", city: "Patna", state: "Bihar", latitude: 25.5356, longitude: 84.8513, branches: "CSE, AI&DS, EE, ME, Civil" },
  { college_id: "NITP001", name: "NIT Patna", short_name: "NIT Patna", type: "nit", city: "Patna", state: "Bihar", latitude: 25.6207, longitude: 85.172, branches: "CSE, ECE, EE, ME, Civil" },
  { college_id: "IIITBH001", name: "IIIT Bhagalpur", short_name: "IIIT Bhagalpur", type: "iiit", city: "Bhagalpur", state: "Bihar", latitude: 25.2571, longitude: 87.0439, branches: "CSE, ECE, Mechatronics" },
  { college_id: "MIT001", name: "Muzaffarpur Institute of Technology", short_name: "MIT Muzaffarpur", type: "state", city: "Muzaffarpur", state: "Bihar", latitude: 26.1197, longitude: 85.3910, branches: "CSE, IT, ECE, EE, ME" },
  { college_id: "BCE001", name: "Bhagalpur College of Engineering", short_name: "BCE Bhagalpur", type: "state", city: "Bhagalpur", state: "Bihar", latitude: 25.2425, longitude: 86.9826, branches: "CSE, ECE, EE, ME, Civil" },
  { college_id: "DCE001", name: "Darbhanga College of Engineering", short_name: "DCE", type: "state", city: "Darbhanga", state: "Bihar", latitude: 26.1542, longitude: 85.8918, branches: "CSE, ECE, EE, ME, Civil" },
  { college_id: "NCE001", name: "Nalanda College of Engineering", short_name: "NCE Chandi", type: "state", city: "Chandi", state: "Bihar", latitude: 25.2000, longitude: 85.5200, branches: "CSE, ECE, EE, ME" },
  { college_id: "BCEBKP001", name: "Bakhtiyarpur College of Engineering", short_name: "BCE Bakhtiyarpur", type: "state", city: "Bakhtiyarpur", state: "Bihar", latitude: 25.4167, longitude: 85.5167, branches: "CSE, ECE, EE, ME" },
  { college_id: "LNJPIT001", name: "Loknayak Jai Prakash Institute of Technology", short_name: "LNJPIT", type: "state", city: "Chapra", state: "Bihar", latitude: 25.7808, longitude: 84.7460, branches: "CSE, ME, Civil" },

    // Jharkhand
  { college_id: "IITISM001", name: "IIT (ISM) Dhanbad", short_name: "IIT Dhanbad", type: "iit", city: "Dhanbad", state: "Jharkhand", latitude: 23.8143, longitude: 86.4412, branches: "CSE, ECE, EE, ME, Mining, Petroleum" },
  { college_id: "BITM001", name: "BIT Mesra", short_name: "BIT Mesra", type: "private", city: "Ranchi", state: "Jharkhand", latitude: 23.4123, longitude: 85.4399, branches: "CSE, IT, ECE, EEE, ME" },
  { college_id: "NITJSR001", name: "National Institute of Technology Jamshedpur", short_name: "NIT Jamshedpur", type: "nit", city: "Jamshedpur", state: "Jharkhand", latitude: 22.8046, longitude: 86.2029, branches: "CSE, ECE, EE, ME, Civil, Metallurgy" },
  { college_id: "IIITRANCHI001", name: "Indian Institute of Information Technology Ranchi", short_name: "IIIT Ranchi", type: "iiit", city: "Ranchi", state: "Jharkhand", latitude: 23.3441, longitude: 85.3096, branches: "CSE, CSE (AI & DS), ECE" },
  { college_id: "BITSINDRI001", name: "BIT Sindri", short_name: "BIT Sindri", type: "state", city: "Sindri", state: "Jharkhand", latitude: 23.6849, longitude: 86.4248, branches: "CSE, IT, ECE, EE, ME, Civil, Mining" },
  { college_id: "NIAMT001", name: "National Institute of Advanced Manufacturing Technology", short_name: "NIAMT Ranchi", type: "state", city: "Ranchi", state: "Jharkhand", latitude: 23.3620, longitude: 85.3313, branches: "ME, Manufacturing, Metallurgy, Computer Engineering" },
  { college_id: "GECPALAMU001", name: "Government Engineering College Palamu", short_name: "GEC Palamu", type: "state", city: "Palamu", state: "Jharkhand", latitude: 24.0333, longitude: 84.0667, branches: "Engineering" },
  { college_id: "RAMGARHEC001", name: "Ramgarh Engineering College", short_name: "Ramgarh EC", type: "state", city: "Ramgarh", state: "Jharkhand", latitude: 23.6300, longitude: 85.5500, branches: "CSE, ECE, EE, ME, Civil" },
  { college_id: "DUMKAEC001", name: "Dumka Engineering College", short_name: "DEC Dumka", type: "state", city: "Dumka", state: "Jharkhand", latitude: 24.2700, longitude: 87.2500, branches: "Civil, ME, EE" },
  { college_id: "AMITYJH001", name: "Amity University Jharkhand", short_name: "Amity Ranchi", type: "private", city: "Ranchi", state: "Jharkhand", latitude: 23.3800, longitude: 85.3300, branches: "CSE and allied specialisations" },
  { college_id: "BITDEOGHAR001", name: "Birla Institute of Technology Deoghar", short_name: "BIT Deoghar", type: "private", city: "Deoghar", state: "Jharkhand", latitude: 24.4764, longitude: 86.6943, branches: "CSE (AI/ML), ECE, EEE, ME" },
  { college_id: "SBU001", name: "Sarala Birla University", short_name: "SBU Ranchi", type: "private", city: "Ranchi", state: "Jharkhand", latitude: 23.3900, longitude: 85.3500, branches: "Engineering" },
  

   // Chhattisgarh
  { college_id: "IITBHILAI001", name: "IIT Bhilai", short_name: "IIT Bhilai", type: "iit", city: "Durg", state: "Chhattisgarh", latitude: 21.1990, longitude: 81.2900, branches: "CSE, Data Science & AI, ECE, EE, ME, Mechatronics" },
  { college_id: "NITRAIPUR001", name: "National Institute of Technology Raipur", short_name: "NIT Raipur", type: "nit", city: "Raipur", state: "Chhattisgarh", latitude: 21.2514, longitude: 81.6296, branches: "CSE, IT, ECE, EE, ME, Civil, Chemical" },
  { college_id: "IIITNR001", name: "IIIT Naya Raipur", short_name: "IIIT Naya Raipur", type: "iiit", city: "Naya Raipur", state: "Chhattisgarh", latitude: 21.1462, longitude: 81.7700, branches: "CSE, ECE, Data Science & AI" },
  { college_id: "GGV001", name: "Guru Ghasidas Vishwavidyalaya", short_name: "GGV Bilaspur", type: "state", city: "Bilaspur", state: "Chhattisgarh", latitude: 22.0797, longitude: 82.1391, branches: "CSE, IT, ECE, ME, Civil, Chemical" },

 
  { college_id: "CGIT001", name: "Chhattisgarh Institute of Technology", short_name: "CGIT Raipur", type: "state", city: "Raipur", state: "Chhattisgarh", latitude: 21.2320, longitude: 81.6100, branches: "CSE, ECE, EE, ME, Civil" },
  { college_id: "GECBILASPUR001", name: "Government Engineering College Bilaspur", short_name: "GEC Bilaspur", type: "state", city: "Bilaspur", state: "Chhattisgarh", latitude: 22.0500, longitude: 82.1500, branches: "CSE, IT, AI & ML, ECE, EE, ME, Civil" },
  { college_id: "GECAMBIKAPUR001", name: "Government Engineering College Ambikapur", short_name: "GEC Ambikapur", type: "state", city: "Ambikapur", state: "Chhattisgarh", latitude: 23.1200, longitude: 83.1900, branches: "CSE, EE, ME, Civil, Mining" },
  { college_id: "GECJAGDALPUR001", name: "Government Engineering College Jagdalpur", short_name: "GEC Jagdalpur", type: "state", city: "Jagdalpur", state: "Chhattisgarh", latitude: 19.0800, longitude: 82.0200, branches: "IT, ECE, EE, ME, Civil, Mining" },

  
  { college_id: "BITDURG001", name: "Bhilai Institute of Technology", short_name: "BIT Durg", type: "private", city: "Durg", state: "Chhattisgarh", latitude: 21.2200, longitude: 81.3500, branches: "CSE, IT, ECE, EE, ME, Civil" },
  { college_id: "RUNGTA001", name: "Rungta College of Engineering and Technology", short_name: "Rungta Bhilai", type: "private", city: "Bhilai", state: "Chhattisgarh", latitude: 21.2100, longitude: 81.3700, branches: "CSE, IT, ECE, EE, ME, Civil" },
  { college_id: "CHOUKSEY001", name: "Chouksey Engineering College", short_name: "Chouksey", type: "private", city: "Bilaspur", state: "Chhattisgarh", latitude: 22.0900, longitude: 82.1600, branches: "CSE, AI & ML, AI & DS, ECE, ME, Civil" },

  //Gujrat
  { college_id: "IITGN001", name: "IIT Gandhinagar", short_name: "IIT Gandhinagar", type: "iit", city: "Gandhinagar", state: "Gujarat", latitude: 23.2114, longitude: 72.6842, branches: "CSE, AI, EE, ME, Civil" },
  { college_id: "SVNIT001", name: "Sardar Vallabhbhai National Institute of Technology", short_name: "SVNIT", type: "nit", city: "Surat", state: "Gujarat", latitude: 21.1663, longitude: 72.7852, branches: "CSE, ECE, EE, ME, Civil" },
  { college_id: "IIITSURAT001", name: "IIIT Surat", short_name: "IIIT Surat", type: "iiit", city: "Surat", state: "Gujarat", latitude: 21.1270, longitude: 72.7800, branches: "CSE, ECE" },
  { college_id: "IIITVADODARA001", name: "Indian Institute of Information Technology Vadodara (Gandhinagar Campus)", short_name: "IIIT Vadodara GN", type: "iiit", city: "Gandhinagar", state: "Gujarat", latitude: 23.2156, longitude: 72.6369, branches: "CSE, IT, AI & DS, ECE" },
  { college_id: "DAIICT001", name: "Dhirubhai Ambani University", short_name: "DA-IICT", type: "private", city: "Gandhinagar", state: "Gujarat", latitude: 23.1870, longitude: 72.6280, branches: "ICT, Mathematics & Computing, ECE-AI" },

  
  { college_id: "NIRMA001", name: "Nirma University", short_name: "Nirma", type: "private", city: "Ahmedabad", state: "Gujarat", latitude: 23.1003, longitude: 72.5417, branches: "CSE, IT, ECE, EE, ME" },
  { college_id: "PDEU001", name: "Pandit Deendayal Energy University", short_name: "PDEU", type: "private", city: "Gandhinagar", state: "Gujarat", latitude: 23.1800, longitude: 72.6400, branches: "Computer, ICT, ECE, ME, Civil" },
  { college_id: "DDU001", name: "Dharmsinh Desai University", short_name: "DDU", type: "private", city: "Nadiad", state: "Gujarat", latitude: 22.6916, longitude: 72.8634, branches: "Computer, IT, ECE, Chemical, ME, Civil" },
  { college_id: "MSUFTE001", name: "Faculty of Technology and Engineering, The Maharaja Sayajirao University of Baroda", short_name: "MSU Baroda FTE", type: "state", city: "Vadodara", state: "Gujarat", latitude: 22.3072, longitude: 73.1812, branches: "CSE, EE, ME, Civil, Chemical" },
  { college_id: "MARWADI001", name: "Marwadi University", short_name: "Marwadi", type: "private", city: "Rajkot", state: "Gujarat", latitude: 22.4230, longitude: 70.8820, branches: "CSE, IT, AI & ML, ECE, ME" },

  
  { college_id: "LDCE001", name: "L.D. College of Engineering", short_name: "LDCE", type: "state", city: "Ahmedabad", state: "Gujarat", latitude: 23.0370, longitude: 72.5630, branches: "Computer, IT, ECE, EE, ME, Civil" },
  { college_id: "VGEC001", name: "Vishwakarma Government Engineering College", short_name: "VGEC", type: "state", city: "Ahmedabad", state: "Gujarat", latitude: 23.1234, longitude: 72.6213, branches: "Computer, IT, ECE, EE, ME, Civil, ICT" },
  { college_id: "IITRAM001", name: "Institute of Infrastructure Technology Research and Management", short_name: "IITRAM", type: "state", city: "Ahmedabad", state: "Gujarat", latitude: 23.1100, longitude: 72.6300, branches: "Computer, EE, ME, Civil" },
  { college_id: "GECSURAT001", name: "Government Engineering College, Surat", short_name: "GEC Surat", type: "state", city: "Surat", state: "Gujarat", latitude: 21.1600, longitude: 72.7900, branches: "Computer, ECE, EE, ME, Civil" },
  { college_id: "BVM001", name: "Birla Vishvakarma Mahavidyalaya", short_name: "BVM", type: "private", city: "Vallabh Vidyanagar", state: "Gujarat", latitude: 22.5590, longitude: 72.9270, branches: "Computer, IT, ECE, EE, ME, Civil" },  

  // Jammu & Kashmir 
  { college_id: "NITSRI001", name: "National Institute of Technology Srinagar", short_name: "NIT Srinagar", type: "nit", city: "Srinagar", state: "Jammu & Kashmir", latitude: 34.1235, longitude: 74.8430, branches: "CSE, IT, ECE, EE, ME, Civil" },
  { college_id: "IITJMU001", name: "IIT Jammu", short_name: "IIT Jammu", type: "iit", city: "Jammu", state: "Jammu & Kashmir", latitude: 32.9887, longitude: 74.8069, branches: "CSE, EE, ME, Civil, Chemical, Materials Engineering" },
  { college_id: "IIITJMU001", name: "IIIT Jammu", short_name: "IIIT Jammu", type: "iiit", city: "Jammu", state: "Jammu & Kashmir", latitude: 32.9860, longitude: 74.8070, branches: "CSE, ECE, CSE (AI specialisations)" },
  { college_id: "IUST001", name: "Islamic University of Science and Technology", short_name: "IUST", type: "state", city: "Awantipora", state: "Jammu & Kashmir", latitude: 33.9156, longitude: 74.9929, branches: "CSE, ECE, EE, Civil, ME" },
  { college_id: "UOKZAKURA001", name: "Institute of Technology, Zakura Campus, University of Kashmir", short_name: "UoK Zakura", type: "state", city: "Srinagar", state: "Jammu & Kashmir", latitude: 34.0900, longitude: 74.8200, branches: "CSE, AI, Cyber Security, ECE, EE, ME, Civil" },

  
  { college_id: "SMVDU001", name: "Shri Mata Vaishno Devi University", short_name: "SMVDU", type: "state", city: "Katra", state: "Jammu & Kashmir", latitude: 33.0250, longitude: 74.9400, branches: "CSE, ECE, EE, ME, Civil" },
  { college_id: "GCETJMU001", name: "Government College of Engineering and Technology, Jammu", short_name: "GCET Jammu", type: "state", city: "Jammu", state: "Jammu & Kashmir", latitude: 32.7400, longitude: 74.8600, branches: "CSE, ECE, EE, ME, Civil" },
  { college_id: "GCETKASH001", name: "Government College of Engineering and Technology, Kashmir", short_name: "GCET Kashmir", type: "state", city: "Ganderbal", state: "Jammu & Kashmir", latitude: 34.2300, longitude: 74.7700, branches: "CSE, EE, ME, Civil, Biomedical" },
  { college_id: "BGSBU001", name: "Baba Ghulam Shah Badshah University", short_name: "BGSBU", type: "state", city: "Rajouri", state: "Jammu & Kashmir", latitude: 33.3780, longitude: 74.3100, branches: "Civil, EE, Computer Engineering" },


  { college_id: "NIELIT001", name: "National Institute of Electronics and Information Technology, Srinagar", short_name: "NIELIT Srinagar", type: "state", city: "Srinagar", state: "Jammu & Kashmir", latitude: 34.0970, longitude: 74.8100, branches: "CS, IT, Electronics" },
  { college_id: "SSM001", name: "SSM College of Engineering", short_name: "SSM Baramulla", type: "private", city: "Baramulla", state: "Jammu & Kashmir", latitude: 34.1990, longitude: 74.3631, branches: "Engineering" },
  
  //Karnatka
  { college_id: "IISCBLR001", name: "Indian Institute of Science", short_name: "IISc Bengaluru", type: "state", city: "Bengaluru", state: "Karnataka", latitude: 13.0219, longitude: 77.5671, branches: "Mathematics and Computing (B.Tech)" },
  { college_id: "NITK001", name: "National Institute of Technology Karnataka", short_name: "NITK Surathkal", type: "nit", city: "Surathkal", state: "Karnataka", latitude: 13.0108, longitude: 74.7943, branches: "CSE, IT, ECE, EE, ME, Civil" },
  { college_id: "IITDH001", name: "IIT Dharwad", short_name: "IIT Dharwad", type: "iit", city: "Dharwad", state: "Karnataka", latitude: 15.4871, longitude: 74.9347, branches: "CSE, EE, ME, Civil" },
  { college_id: "IIITB001", name: "IIIT Bangalore", short_name: "IIIT-B", type: "iiit", city: "Bengaluru", state: "Karnataka", latitude: 12.8449, longitude: 77.6632, branches: "CSE, ECE" },
  { college_id: "PESU001", name: "PES University", short_name: "PES University", type: "private", city: "Bengaluru", state: "Karnataka", latitude: 12.9347, longitude: 77.5350, branches: "CSE, AI & ML, ECE, EE, ME" },


  { college_id: "RVCE001", name: "RV College of Engineering", short_name: "RVCE", type: "private", city: "Bengaluru", state: "Karnataka", latitude: 12.9237, longitude: 77.4987, branches: "CSE, ISE, AI & ML, ECE, EE, ME" },
  { college_id: "MSRIT001", name: "M.S. Ramaiah Institute of Technology", short_name: "MSRIT", type: "private", city: "Bengaluru", state: "Karnataka", latitude: 13.0275, longitude: 77.5650, branches: "CSE, ISE, AI & ML, ECE, EE, ME" },
  { college_id: "BMSCE001", name: "BMS College of Engineering", short_name: "BMSCE", type: "private", city: "Bengaluru", state: "Karnataka", latitude: 12.9410, longitude: 77.5655, branches: "CSE, ISE, ECE, EE, ME, Civil" },
  { college_id: "MITMANIPAL001", name: "Manipal Institute of Technology", short_name: "MIT Manipal", type: "private", city: "Manipal", state: "Karnataka", latitude: 13.3523, longitude: 74.7925, branches: "CSE, IT, AI & ML, ECE, EE, ME, Civil" },
  { college_id: "NMIT001", name: "Nitte Meenakshi Institute of Technology", short_name: "NMIT", type: "private", city: "Bengaluru", state: "Karnataka", latitude: 13.1300, longitude: 77.5900, branches: "CSE, AI & ML, ECE, EE, ME" },
  { college_id: "SIT001", name: "Siddaganga Institute of Technology", short_name: "SIT Tumakuru", type: "private", city: "Tumakuru", state: "Karnataka", latitude: 13.3412, longitude: 77.1080, branches: "CSE, ISE, AI & ML, ECE, EE, ME" },
  { college_id: "NIEMYSORE001", name: "The National Institute of Engineering", short_name: "NIE Mysuru", type: "private", city: "Mysuru", state: "Karnataka", latitude: 12.3000, longitude: 76.6500, branches: "CSE, ISE, ECE, EE, ME, Civil" },


  { college_id: "UVCE001", name: "University Visvesvaraya College of Engineering", short_name: "UVCE", type: "state", city: "Bengaluru", state: "Karnataka", latitude: 12.9766, longitude: 77.5913, branches: "CSE, ECE, EE, ME, Civil" },
  { college_id: "GECHASSAN001", name: "Government Engineering College, Hassan", short_name: "GEC Hassan", type: "state", city: "Hassan", state: "Karnataka", latitude: 13.0100, longitude: 76.1000, branches: "CSE, ECE, EE, ME, Civil" },
  { college_id: "GECHAVERI001", name: "Government Engineering College, Haveri", short_name: "GEC Haveri", type: "state", city: "Haveri", state: "Karnataka", latitude: 14.7950, longitude: 75.4000, branches: "Engineering" },  


  // Madhya Pradesh

  { college_id: "IITINDORE001", name: "Indian Institute of Technology Indore", short_name: "IIT Indore", type: "iit", city: "Indore", state: "Madhya Pradesh", latitude: 22.5210, longitude: 75.9210, branches: "Engineering" },
  { college_id: "MANITBHOPAL001", name: "Maulana Azad National Institute of Technology Bhopal", short_name: "MANIT Bhopal", type: "nit", city: "Bhopal", state: "Madhya Pradesh", latitude: 23.2117, longitude: 77.4134, branches: "Engineering" },
  { college_id: "ABVIIITM001", name: "Atal Bihari Vajpayee Indian Institute of Information Technology and Management, Gwalior", short_name: "ABV-IIITM Gwalior", type: "iiit", city: "Gwalior", state: "Madhya Pradesh", latitude: 26.2262, longitude: 78.1823, branches: "Engineering" },
  { college_id: "IIITDMJBP001", name: "Indian Institute of Information Technology, Design and Manufacturing, Jabalpur", short_name: "IIITDM Jabalpur", type: "iiit", city: "Jabalpur", state: "Madhya Pradesh", latitude: 23.1565, longitude: 79.9364, branches: "Engineering" },

  
  { college_id: "SGSITS001", name: "Shri G.S. Institute of Technology and Science", short_name: "SGSITS", type: "state", city: "Indore", state: "Madhya Pradesh", latitude: 22.7174, longitude: 75.8646, branches: "Engineering" },
  { college_id: "IETDAVV001", name: "Institute of Engineering and Technology, Devi Ahilya Vishwavidyalaya", short_name: "IET DAVV", type: "state", city: "Indore", state: "Madhya Pradesh", latitude: 22.6868, longitude: 75.8800, branches: "Engineering" },
  { college_id: "JEC002", name: "Jabalpur Engineering College", short_name: "JEC Jabalpur", type: "state", city: "Jabalpur", state: "Madhya Pradesh", latitude: 23.1800, longitude: 79.9500, branches: "Engineering" },
  { college_id: "MITSGWL001", name: "Madhav Institute of Technology and Science", short_name: "MITS Gwalior", type: "state", city: "Gwalior", state: "Madhya Pradesh", latitude: 26.2085, longitude: 78.1866, branches: "Engineering" },
  { college_id: "UITRGPV001", name: "University Institute of Technology, Rajiv Gandhi Proudyogiki Vishwavidyalaya", short_name: "UIT RGPV", type: "state", city: "Bhopal", state: "Madhya Pradesh", latitude: 23.2300, longitude: 77.4560, branches: "Engineering" },
  { college_id: "IIITBHOPAL001", name: "Indian Institute of Information Technology Bhopal", short_name: "IIIT Bhopal", type: "iiit", city: "Bhopal", state: "Madhya Pradesh", latitude: 23.2600, longitude: 77.4300, branches: "Engineering" },
  { college_id: "UECUJJAIN001", name: "University Engineering College Ujjain", short_name: "UEC Ujjain", type: "state", city: "Ujjain", state: "Madhya Pradesh", latitude: 23.1816, longitude: 75.7895, branches: "Engineering" },
  { college_id: "REWAEC001", name: "Rewa Engineering College", short_name: "Rewa EC", type: "state", city: "Rewa", state: "Madhya Pradesh", latitude: 24.5350, longitude: 81.3000, branches: "Engineering" },
  { college_id: "BUIT001", name: "University Institute of Technology, Barkatullah University", short_name: "BUIT Bhopal", type: "state", city: "Bhopal", state: "Madhya Pradesh", latitude: 23.2300, longitude: 77.4200, branches: "Engineering" },
  { college_id: "IGECSAGAR001", name: "Indira Gandhi Engineering College", short_name: "IGEC Sagar", type: "state", city: "Sagar", state: "Madhya Pradesh", latitude: 23.8388, longitude: 78.7378, branches: "Engineering" },

  
  { college_id: "LNCT001", name: "LNCT Bhopal", short_name: "LNCT", type: "private", city: "Bhopal", state: "Madhya Pradesh", latitude: 23.2110, longitude: 77.4330, branches: "Engineering" },
  { college_id: "IESCT001", name: "IES College of Technology", short_name: "IES Bhopal", type: "private", city: "Bhopal", state: "Madhya Pradesh", latitude: 23.2820, longitude: 77.4180, branches: "Engineering" },
  { college_id: "AMITYGWL001", name: "Amity University Madhya Pradesh", short_name: "Amity Gwalior", type: "private", city: "Gwalior", state: "Madhya Pradesh", latitude: 26.2000, longitude: 78.2000, branches: "Engineering" },
  { college_id: "RNTU001", name: "Rabindranath Tagore University", short_name: "RNTU Raisen", type: "private", city: "Raisen", state: "Madhya Pradesh", latitude: 23.3300, longitude: 77.7800, branches: "Engineering" },
  { college_id: "OIST001", name: "Oriental Institute of Science and Technology", short_name: "OIST Bhopal", type: "private", city: "Bhopal", state: "Madhya Pradesh", latitude: 23.2400, longitude: 77.4200, branches: "Engineering" },
  { college_id: "MEDICAPS001", name: "Medi-Caps University", short_name: "Medi-Caps", type: "private", city: "Indore", state: "Madhya Pradesh", latitude: 22.6010, longitude: 75.8320, branches: "Engineering" },

  
  // Odisha
  { college_id: "IITBBS001", name: "IIT Bhubaneswar", short_name: "IIT BBS", type: "iit", city: "Bhubaneswar", state: "Odisha", latitude: 20.1483, longitude: 85.6712, branches: "CSE, ECE, EE, ME, CE, MM" },
  { college_id: "NITRKL001", name: "NIT Rourkela", short_name: "NIT Rourkela", type: "nit", city: "Rourkela", state: "Odisha", latitude: 22.2533, longitude: 84.9011, branches: "CSE, ECE, EE, ME, Chemical" },
  { college_id: "IIITBBS001", name: "IIIT Bhubaneswar", short_name: "IIIT BBS", type: "iiit", city: "Bhubaneswar", state: "Odisha", latitude: 20.2947, longitude: 85.7434, branches: "CSE, IT, CE, ETC, EEE" },
  { college_id: "KIIT001", name: "KIIT University", short_name: "KIIT", type: "private", city: "Bhubaneswar", state: "Odisha", latitude: 20.3548, longitude: 85.8195, branches: "CSE, IT, ECE, ME" },

 
  // Maharashtra
  { college_id: "IITB001", name: "IIT Bombay", short_name: "IIT Bombay", type: "iit", city: "Mumbai", state: "Maharashtra", latitude: 19.1334, longitude: 72.9133, branches: "CSE, EE, ME, Aerospace, Chem" },
  { college_id: "VNIT001", name: "VNIT Nagpur", short_name: "VNIT", type: "nit", city: "Nagpur", state: "Maharashtra", latitude: 21.1232, longitude: 79.0515, branches: "CSE, ECE, EE, ME, Civil" },
  { college_id: "IIITN001", name: "IIIT Nagpur", short_name: "IIIT Nagpur", type: "iiit", city: "Nagpur", state: "Maharashtra", latitude: 20.9498, longitude: 79.0264, branches: "CSE, ECE" },
  { college_id: "COEP001", name: "COEP Technological University", short_name: "COEP Pune", type: "state", city: "Pune", state: "Maharashtra", latitude: 18.5293, longitude: 73.8565, branches: "CSE, EnTC, EE, ME, Civil" },
  { college_id: "VJTI001", name: "VJTI Mumbai", short_name: "VJTI", type: "state", city: "Mumbai", state: "Maharashtra", latitude: 19.0222, longitude: 72.8561, branches: "CSE, IT, EnTC, EE, ME" },

  // Tamil Nadu
  { college_id: "IITM001", name: "IIT Madras", short_name: "IIT Madras", type: "iit", city: "Chennai", state: "Tamil Nadu", latitude: 12.9915, longitude: 80.2337, branches: "CSE, EE, ME, Aerospace, Ocean" },
  { college_id: "NITT001", name: "NIT Tiruchirappalli", short_name: "NIT Trichy", type: "nit", city: "Tiruchirappalli", state: "Tamil Nadu", latitude: 10.7589, longitude: 78.8132, branches: "CSE, ECE, EEE, ME, Chem" },
  { college_id: "IIITDMK001", name: "IIITDM Kancheepuram", short_name: "IIITDM-K", type: "iiit", city: "Chennai", state: "Tamil Nadu", latitude: 12.8396, longitude: 80.1372, branches: "CSE, ECE, ME" },
  { college_id: "VIT001", name: "VIT Vellore", short_name: "VIT", type: "private", city: "Vellore", state: "Tamil Nadu", latitude: 12.9692, longitude: 79.1559, branches: "CSE, IT, ECE, ME" },

  // Delhi
  { college_id: "IITD001", name: "IIT Delhi", short_name: "IIT Delhi", type: "iit", city: "New Delhi", state: "Delhi", latitude: 28.545, longitude: 77.1926, branches: "CSE, EE, MnC, ME, Chem" },
  { college_id: "NITD001", name: "NIT Delhi", short_name: "NIT Delhi", type: "nit", city: "New Delhi", state: "Delhi", latitude: 28.8165, longitude: 77.1333, branches: "CSE, ECE, EE" },
  { college_id: "IIITD001", name: "IIIT Delhi", short_name: "IIIT-D", type: "iiit", city: "New Delhi", state: "Delhi", latitude: 28.5456, longitude: 77.2732, branches: "CSE, CSAM, CSD, ECE" },
  { college_id: "DTU001", name: "Delhi Technological University", short_name: "DTU", type: "state", city: "New Delhi", state: "Delhi", latitude: 28.7501, longitude: 77.1177, branches: "CSE, IT, SE, ECE, EE, ME" },
  { college_id: "NSUT001", name: "NSUT Delhi", short_name: "NSUT", type: "state", city: "New Delhi", state: "Delhi", latitude: 28.61, longitude: 77.0379, branches: "CSE, IT, ECE, EE, ME" },

  // Uttar Pradesh
  { college_id: "IITK001", name: "IIT Kanpur", short_name: "IIT Kanpur", type: "iit", city: "Kanpur", state: "Uttar Pradesh", latitude: 26.5123, longitude: 80.2329, branches: "CSE, EE, ME, Aerospace, Chem" },
  { college_id: "IITBHU001", name: "IIT (BHU) Varanasi", short_name: "IIT BHU", type: "iit", city: "Varanasi", state: "Uttar Pradesh", latitude: 25.2623, longitude: 82.9894, branches: "CSE, MnC, ECE, EE, ME" },
  { college_id: "MNNIT001", name: "MNNIT Allahabad", short_name: "MNNIT", type: "nit", city: "Prayagraj", state: "Uttar Pradesh", latitude: 25.492, longitude: 81.8639, branches: "CSE, ECE, EE, ME, Chem" },
  { college_id: "IIITA001", name: "IIIT Allahabad", short_name: "IIIT-A", type: "iiit", city: "Prayagraj", state: "Uttar Pradesh", latitude: 25.4294, longitude: 81.7714, branches: "IT, ECE" },

  // West Bengal
  { college_id: "IITKGP001", name: "IIT Kharagpur", short_name: "IIT KGP", type: "iit", city: "Kharagpur", state: "West Bengal", latitude: 22.3149, longitude: 87.3105, branches: "CSE, ECE, EE, ME, Civil" },
  { college_id: "NITDGP001", name: "NIT Durgapur", short_name: "NIT Durgapur", type: "nit", city: "Durgapur", state: "West Bengal", latitude: 23.5477, longitude: 87.2931, branches: "CSE, ECE, EE, ME, Chem" },
  { college_id: "JU001", name: "Jadavpur University", short_name: "Jadavpur", type: "state", city: "Kolkata", state: "West Bengal", latitude: 22.4989, longitude: 88.3714, branches: "CSE, IT, ETCE, EE, ME" },

  // Telangana
  { college_id: "IITH001", name: "IIT Hyderabad", short_name: "IIT Hyd", type: "iit", city: "Sangareddy", state: "Telangana", latitude: 17.5947, longitude: 78.123, branches: "CSE, AI, EE, ME, Civil" },
  { college_id: "NITW001", name: "NIT Warangal", short_name: "NIT Warangal", type: "nit", city: "Warangal", state: "Telangana", latitude: 17.9835, longitude: 79.5308, branches: "CSE, ECE, EEE, ME, Chem" },
  { college_id: "IIITH001", name: "IIIT Hyderabad", short_name: "IIIT-H", type: "iiit", city: "Hyderabad", state: "Telangana", latitude: 17.4456, longitude: 78.3489, branches: "CSE, ECE" },

  


];

// Simplified India state shapes
export const INDIA_STATES: { name: string; d: string }[] = [
  { name: "Jammu & Kashmir", d: "M150 28 L195 22 L225 48 L210 80 L175 88 L152 65 Z" },
  { name: "Ladakh", d: "M195 22 L265 18 L280 58 L245 84 L225 48 Z" },
  { name: "Himachal Pradesh", d: "M188 86 L232 82 L245 118 L202 126 Z" },
  { name: "Punjab", d: "M154 96 L188 86 L202 126 L166 138 Z" },
  { name: "Uttarakhand", d: "M232 114 L276 122 L266 154 L228 144 Z" },
  { name: "Haryana", d: "M166 138 L206 128 L212 168 L174 176 Z" },
  { name: "Delhi", d: "M204 156 L220 156 L220 172 L204 172 Z" },
  { name: "Rajasthan", d: "M82 152 L166 138 L196 184 L176 254 L110 248 L72 198 Z" },
  { name: "Uttar Pradesh", d: "M212 146 L290 154 L338 206 L308 248 L224 236 L204 186 Z" },
  { name: "Bihar", d: "M334 198 L404 198 L402 246 L326 244 Z" },
  { name: "Jharkhand", d: "M326 244 L394 246 L388 298 L330 296 Z" },
  { name: "West Bengal", d: "M394 222 L434 230 L428 320 L388 308 L394 246 Z" },
  { name: "Gujarat", d: "M58 238 L128 246 L142 308 L90 326 L56 286 Z" },
  { name: "Madhya Pradesh", d: "M154 252 L288 246 L306 310 L176 316 Z" },
  { name: "Chhattisgarh", d: "M294 254 L332 254 L328 346 L286 336 Z" },
  { name: "Odisha", d: "M328 298 L392 302 L380 368 L322 362 Z" },
  { name: "Maharashtra", d: "M138 312 L256 312 L272 396 L158 416 L132 360 Z" },
  { name: "Telangana", d: "M232 366 L294 366 L296 426 L236 426 Z" },
  { name: "Andhra Pradesh", d: "M236 426 L318 414 L302 490 L246 492 Z" },
  { name: "Karnataka", d: "M158 416 L236 416 L238 504 L178 514 L154 460 Z" },
  { name: "Tamil Nadu", d: "M220 492 L288 492 L262 574 L216 564 Z" },
  { name: "Kerala", d: "M178 514 L216 516 L216 574 L190 568 Z" },
  { name: "Assam", d: "M452 198 L536 190 L534 226 L456 230 Z" },
  { name: "North East", d: "M448 228 L544 228 L546 286 L466 288 Z" },
];

export const TYPE_LABELS: Record<"all" | CollegeType, string> = {
  all: "All",
  iit: "IITs",
  nit: "NITs",
  iiit: "IIITs",
  state: "State Govt",
  private: "Private",
};

// Approximate lat/lng -> SVG (600x620) projection
export function project(lat: number, lng: number) {
  const x = ((lng - 67) / (98 - 67)) * 520 + 40;
  const y = ((37.5 - lat) / (37.5 - 6.5)) * 560 + 20;
  return { x, y };
}