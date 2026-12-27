import json, re, sys

def R(t, u, n=None):
    d = {"t": t, "u": u}
    if n:
        d["n"] = n
    return d

# YouTube search term shown under each lesson. Every new skill needs one.
YT = {
 "pxl": "Excel for lab and clinical data tutorial",
 "pstats": "biostatistics p-value and t-test explained for beginners",
 "pprism": "GraphPad Prism tutorial graphs and statistical tests",
 "pr": "R programming for biologists beginners",
 "plit": "PubMed search and how to read a research paper",
 "pzot": "Zotero tutorial for students",
 "pecg": "ECG interpretation basics for students",
 "pspiro": "spirometry interpretation for beginners",
 "pvitals": "vital signs and manual blood pressure measurement demonstration",
 "peeg": "EEG and nerve conduction study basics",
 "panimal": "laboratory animal handling and research ethics ARRIVE guidelines",
 "psafe": "laboratory safety and biosafety levels explained",
 "pcalc": "molarity and dilution calculations for lab students",
 "pcvresp": "cardiac cycle and gas exchange physiology lecture",
 "pneuro": "action potential and synapse neurophysiology lecture",
 "pendo": "endocrine and metabolic physiology lecture",
 "ppharm": "pharmacokinetics and pharmacodynamics basics",
 "pex": "exercise physiology basics lecture",
 "pdesign": "experimental design and research ethics for students",
 "pcv": "science graduate CV and LinkedIn profile tips",
 "pwrite": "how to write a scientific abstract",
 "pbls": "CPR and first aid basic life support demonstration",
 "psiwes": "how to get a good SIWES placement in Nigeria",
 "pnet": "informational interview tips for science students",
 "ppost": "how to choose an MSc or PhD programme and supervisor",
 "psales": "medical laboratory equipment sales training for beginners",
}

def S(id, cat, title, hrs, why, first, res):
    return {"id": id, "yt": YT[id], "cat": cat, "title": title, "hrs": hrs, "why": why, "first": first, "res": res}

skills = [
 # ---------- Digital ----------
 S("pxl", "Digital", "Spreadsheets for lab and clinical data", 6,
   "Test results, practical data and patient logs all end up in spreadsheets. Clean tables, formulas and charts are expected from your first week.",
   "Rebuild the table from one of your practical reports with formulas and a chart.",
   [R("Excel Easy", "https://www.excel-easy.com", "Free step-by-step tutorials.")]),
 S("pstats", "Digital", "Biostatistics essentials", 10,
   "Reading a paper, comparing two groups or defending your final-year project all depend on choosing the right test and knowing what a p-value says.",
   "Watch StatQuest on p-values, then run a t-test on your own practical data in JASP.",
   [R("StatQuest on YouTube", "https://www.youtube.com/@statquest", "Clear, short statistics videos."),
    R("JASP", "https://jasp-stats.org", "Free point-and-click statistics software."),
    R("Khan Academy statistics", "https://www.khanacademy.org/math/statistics-probability")]),
 S("pprism", "Digital", "Graphs and tests in GraphPad Prism", 6,
   "Many physiology labs and journals use Prism for dose-response curves and group comparisons. Knowing it makes research assistant roles easier to win.",
   "Plot a bar chart with error bars from your own practical data and add the right post-test.",
   [R("GraphPad Prism guides", "https://www.graphpad.com/guides/prism/latest/user-guide/", "Official guides. Prism is paid software with a free trial; JASP covers the basics at no cost.")]),
 S("pr", "Digital", "R for data analysis", 20,
   "The free language behind much of modern research statistics. It also opens remote data and research assistant work.",
   "Work through the first four chapters of R for Data Science and plot a dataset of your own.",
   [R("R for Data Science", "https://r4ds.hadley.nz", "Free online book."),
    R("R project", "https://www.r-project.org", "Download R here.")]),
 S("plit", "Digital", "Finding and reading papers", 4,
   "Final-year projects, MSc applications and clinical roles all expect you to find the evidence and judge it quickly.",
   "Find three recent papers on your project topic in PubMed and write two lines on what each one found.",
   [R("PubMed", "https://pubmed.ncbi.nlm.nih.gov", "Free index of biomedical papers."),
    R("African Journals Online", "https://www.ajol.info", "African-published journals, many free."),
    R("Google Scholar", "https://scholar.google.com")]),
 S("pzot", "Digital", "Reference managers (Zotero)", 2,
   "Saves hours on your project and later your thesis. Citations and bibliographies format themselves.",
   "Install Zotero, add five papers and generate a bibliography in the style your department uses.",
   [R("Zotero", "https://www.zotero.org", "Free and open source. Extra cloud storage is paid.")]),
 # ---------- Lab & quality ----------
 S("pecg", "Lab & quality", "ECG basics", 10,
   "Recording and reading a resting ECG is the entry skill for cardiac physiology roles, and school rarely teaches it hands-on.",
   "Learn the 12 lead placements, then read ten normal and abnormal traces and name the rhythm.",
   [R("LITFL ECG Library", "https://litfl.com/ecg-library/", "Free, well-explained ECG examples. Also promotes paid courses."),
    R("Ninja Nerd on YouTube", "https://www.youtube.com/@NinjaNerdScience", "Long, clear lectures on cardiac physiology.")]),
 S("pspiro", "Lab & quality", "Spirometry basics", 6,
   "Lung function testing is a core clinical physiology task. Knowing FEV1, FVC and what a good effort looks like sets you apart.",
   "Learn FEV1, FVC and the FEV1/FVC ratio, then interpret three sample spirometry reports.",
   [R("Pulmonary Function Tests (StatPearls)", "https://ncbi.nlm.nih.gov/books/NBK482339", "Free chapter with a spirometry section."),
    R("ATS/ERS spirometry standard (2019)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6794117/", "Free and technical.")]),
 S("pvitals", "Lab & quality", "Vital signs and blood pressure technique", 4,
   "Accurate vitals underpin every clinical test. Wrong cuff size or posture gives wrong readings.",
   "Measure BP on three classmates with the correct cuff size and posture, and compare your readings with a digital monitor.",
   [R("Vital signs chapter", "https://uw.pressbooks.pub/fcmtextbook/chapter/vital-signs/", "Free textbook chapter."),
    R("AHA: rules for measuring blood pressure", "https://www.heart.org/en/news/2024/06/25/the-rules-for-measuring-blood-pressure-", "Short free article.")]),
 S("peeg", "Lab & quality", "EEG and nerve conduction basics", 8,
   "Neurophysiology units record brain and nerve signals. Understanding what the traces mean helps when you meet the equipment for the first time.",
   "Watch an introduction to EEG waves, then match each wave band (alpha, beta, theta, delta) to the state it reflects.",
   [R("Ninja Nerd on YouTube", "https://www.youtube.com/@NinjaNerdScience", "Neurology and neurophysiology lectures."),
    R("Khan Academy health and medicine", "https://www.khanacademy.org/science/health-and-medicine")]),
 S("panimal", "Lab & quality", "Animal handling and research ethics", 6,
   "Many research roles and final-year projects use animal models. Ethical approval, humane handling and clean records are not optional.",
   "Read the ARRIVE guidelines and list which items apply to your own project design.",
   [R("ARRIVE guidelines", "https://arriveguidelines.org", "International standard for reporting animal research.")]),
 S("psafe", "Lab & quality", "Lab safety and biosafety", 3,
   "Employers trust people who handle samples, sharps and waste correctly. It is also a common interview question.",
   "Write a one-page checklist for handling blood samples and sharps, then compare it with your lab's rules.",
   [R("WHO Laboratory Biosafety Manual", "https://www.who.int/publications/i/item/9789240011311", "Free, 4th edition.")]),
 S("pcalc", "Lab & quality", "Lab calculations and solutions", 4,
   "Dilutions, molarity and unit conversions come up in every practical and every research lab. Errors here ruin whole experiments.",
   "Work ten dilution and molarity problems, then prepare a real dilution series if your lab allows.",
   [R("Khan Academy chemistry", "https://www.khanacademy.org/science/chemistry", "Practice problems with feedback.")]),
 # ---------- Knowledge ----------
 S("pcvresp", "Knowledge", "Cardiovascular and respiratory physiology", 12,
   "The foundation for clinical physiology work. Cardiac output, gas exchange and blood pressure control are the topics interviews return to.",
   "Draw the cardiac cycle from memory with pressure and volume curves, then check it against a lecture.",
   [R("Ninja Nerd on YouTube", "https://www.youtube.com/@NinjaNerdScience"),
    R("Khan Academy health and medicine", "https://www.khanacademy.org/science/health-and-medicine")]),
 S("pneuro", "Knowledge", "Neurophysiology refresher", 10,
   "Action potentials, synapses and reflexes underlie neuro testing and much of research physiology.",
   "Explain an action potential step by step to a friend without notes, then fix the gaps.",
   [R("Khan Academy health and medicine", "https://www.khanacademy.org/science/health-and-medicine"),
    R("Ninja Nerd on YouTube", "https://www.youtube.com/@NinjaNerdScience")]),
 S("pendo", "Knowledge", "Endocrine and metabolic physiology", 8,
   "Hormone control and glucose regulation connect directly to diabetes, thyroid and fertility testing, which are growing diagnostic areas.",
   "Draw the feedback loop for insulin and glucagon, then add the thyroid axis.",
   [R("Ninja Nerd on YouTube", "https://www.youtube.com/@NinjaNerdScience", "Endocrine lecture series."),
    R("Khan Academy health and medicine", "https://www.khanacademy.org/science/health-and-medicine")]),
 S("ppharm", "Knowledge", "Pharmacology basics", 10,
   "Pharma and research employers expect you to understand how drugs move through and act on the body.",
   "Learn absorption, distribution, metabolism and excretion, then trace one drug you know through all four steps.",
   [R("Ninja Nerd on YouTube", "https://www.youtube.com/@NinjaNerdScience", "Pharmacology lectures."),
    R("Khan Academy health and medicine", "https://www.khanacademy.org/science/health-and-medicine")]),
 S("pex", "Knowledge", "Exercise physiology basics", 10,
   "Energy systems, heart rate and training load are the knowledge base for fitness, rehab and sports roles.",
   "Estimate your own maximum heart rate and training zones, then explain which energy system a 100 m sprint and a 5 km run use.",
   [R("Open Textbook of Exercise Physiology", "https://pressbooks.openeducationalberta.ca/otep", "Free online book.")]),
 S("pdesign", "Knowledge", "Experimental design and research ethics", 8,
   "A strong project design is the best proof of research ability for MSc and research assistant applications.",
   "Write a one-page design for your project with your question, groups, sample size, outcome and ethics approval step.",
   [R("Khan Academy statistics", "https://www.khanacademy.org/math/statistics-probability"),
    R("Zotero", "https://www.zotero.org", "Keep your sources organised while you plan. Extra cloud storage is paid.")]),
 # ---------- Career ----------
 S("pcv", "Career", "Science CV, LinkedIn and job boards", 3,
   "Recruiters skim. A one-page CV that lists equipment skills, software and projects gets read.",
   "Draft a one-page CV with Equipment, Software and Projects sections, then mirror it on LinkedIn. The CV builder in OfCourse can help.",
   [R("Jobberman", "https://www.jobberman.com", "Free account."), R("MyJobMag", "https://www.myjobmag.com"), R("LinkedIn", "https://www.linkedin.com")]),
 S("pwrite", "Career", "Scientific writing", 8,
   "Reports, project write-ups and papers all rely on clear, structured writing. It is also what separates applicants for a research post.",
   "Rewrite the abstract of your last practical report in 150 words: question, method, result, meaning.",
   [R("Writing in the Sciences", "https://www.coursera.org/learn/sciwrite", "Needs sign-up; the certificate is paid, and full access may be too.")]),
 S("pbls", "Career", "First aid and CPR", 4,
   "Clinical employers and gyms want staff who can respond to an emergency. A certificate is a quick, concrete line on your CV.",
   "Find a first aid or CPR course near you and book a place.",
   [R("American Heart Association CPR", "https://cpr.heart.org", "Standards and training information. Free video and guidelines; full courses are paid."),
    R("Nigerian Red Cross Society", "https://redcrossnigeria.org/first-aid-training/", "Look for first aid training in your state. Courses are booked; ask about the fee.")]),
 S("psiwes", "Career", "Getting a good SIWES placement", 3,
   "Where you do SIWES shapes your skills and your first contacts. Hospital physiology units, diagnostic centres and research institutes give the most relevant experience.",
   "List five places that do physiology-related testing near you and email each with your CV before the placement window.",
   [R("Industrial Training Fund (ITF)", "https://itf.gov.ng", "The body that runs SIWES.")]),
 S("pnet", "Career", "Talk to working physiologists", 5,
   "Real jobs differ from course descriptions. Three short conversations tell you more than a month of reading.",
   "Ask lecturers, alumni and clinic or lab staff for 15 minutes each and ask what they do on a normal day.",
   [R("LinkedIn", "https://www.linkedin.com", "Search for alumni from your department.")]),
 S("ppost", "Career", "Planning your MSc or PhD", 4,
   "Most academic and research routes need a postgraduate degree. A clear plan and strong project help your application.",
   "List three programmes, their entry requirements and deadlines, and one supervisor whose work interests you.",
   [R("Commonwealth Scholarships", "https://cscuk.fcdo.gov.uk", "Funding for study in the UK."),
    R("The Physiological Society", "https://www.physoc.org", "Training, events and grants in physiology. Some resources are for members only.")]),
 S("psales", "Career", "Selling health and lab products", 4,
   "Pharma, diagnostics and equipment companies hire graduates who understand the science and can explain it to buyers.",
   "Pick one product, such as a glucometer, and write a one-minute pitch for a clinic manager.",
   [R("The Power of Selling", "https://biz.libretexts.org/Bookshelves/Marketing/The_Power_of_Selling", "Free textbook on selling in general.")]),
]

# sanity: unique ids
ids = [s["id"] for s in skills]
assert len(ids) == len(set(ids)), "duplicate skill ids"
sid = set(ids)

def F(id, name, tag, does, day, roles, where, core, help, path, real):
    for x in core + help:
        assert x in sid, (id, x)
    return {"id": id, "name": name, "tag": tag, "does": does, "day": day, "roles": roles,
            "where": where, "core": core, "help": help, "path": path, "real": real}

fields = [
 F("clinphys", "Clinical and diagnostic physiology",
   "Record and measure how the heart, lungs and nerves work.",
   ["Record resting ECGs and other heart tests",
    "Run lung function tests such as spirometry",
    "Take vitals and prepare patients for tests",
    "Report results to doctors and keep equipment working"],
   "You start by checking the ECG machine and spirometer, then see patients booked for the morning. A patient struggles with the breathing test, so you coach the technique and repeat it until the effort meets the standard before you pass the report to the doctor.",
   ["Clinical physiologist", "Cardiac or ECG technician", "Diagnostic centre physiologist", "Outpatient physiologist"],
   ["Private cardiac and diagnostic clinics (a Lagos cardiovascular clinic has advertised a clinical physiologist role)",
    "Diagnostic companies (Union Diagnostics and Clinical Services has asked for a B.Sc. Physiology)",
    "Mission and private hospitals (one Catholic hospital has advertised a physiologist post)",
    "Teaching hospitals and federal medical centres: ask the cardiology, chest and neurophysiology units"],
   ["pecg", "pspiro", "pvitals", "pcvresp"],
   ["peeg", "psafe", "pbls", "pxl", "pcv", "psiwes"],
   [["In school", "Learn the equipment on your own: ECG and spirometry basics, vital signs, and the cardiovascular and respiratory physiology behind them. Few courses teach these hands-on."],
    ["SIWES", "Aim for a hospital cardiology or chest unit, or a private diagnostic centre. Ask to observe and then run tests under supervision."],
    ["After graduation", "Apply to clinics and diagnostic centres, and keep adding certified skills. Plan further study if you want to move up or into teaching."]],
   "Clinical physiology jobs exist but are few, and many employers ask for hands-on equipment experience that the degree does not guarantee. Physiology courses in Nigeria are often light on equipment skills, so you need to build them yourself. Titles and rules vary by employer, so check what each one needs."),
 F("resinst", "Research institutes, pharma and biotech",
   "Test how the body responds to drugs, diseases and treatments.",
   ["Run experiments and record the results",
    "Handle lab animals and samples under ethical rules",
    "Analyse data and prepare reports",
    "Support studies on new drugs and treatments"],
   "You prepare solutions, dose the animals in your study group and record their responses at fixed times. Back at your desk you enter the data, run the comparison in Prism and flag one result that looks off before the supervisor's meeting.",
   ["Research assistant", "Laboratory technologist", "Preclinical study assistant", "Quality control assistant"],
   ["Nigerian Institute of Medical Research (NIMR), Yaba, Lagos",
    "National Institute for Pharmaceutical Research and Development (NIPRD), Abuja",
    "Pharmaceutical manufacturers and biotech start-ups",
    "University and teaching hospital research units"],
   ["panimal", "pcalc", "pstats", "plit"],
   ["ppharm", "pprism", "pr", "pdesign", "psafe", "pwrite", "psiwes"],
   [["In school", "Take lab skills seriously: calculations, safe handling and careful records. Learn Prism or JASP and read papers from your project area."],
    ["SIWES", "Apply early to research institutes and pharma plants. Past students have done placements at NIMR and NIPRD."],
    ["After graduation", "Look for research assistant posts and project roles. Most senior research roles need an MSc, so plan for it."]],
   "Placements and jobs are competitive, and many research roles ask for a postgraduate degree. A strong project, clean data skills and good references from supervisors matter more than your title."),
 F("acad", "Academia and teaching",
   "Teach physiology and grow into research.",
   ["Assist in practicals and tutorials",
    "Mark scripts and support students",
    "Run your own research under supervision",
    "Write papers and present at conferences"],
   "You supervise a practical on nerve and muscle recording, help students who cannot get a clean trace, and mark the reports. In the afternoon you work on your own data for the MSc you are doing alongside the job.",
   ["Graduate assistant", "Teaching assistant", "Research student", "Assistant lecturer (after MSc)"],
   ["Departments of Physiology in federal, state and private universities",
    "Colleges of medicine and health sciences",
    "Physiological Society of Nigeria meetings and its annual conference for networking",
    "Postgraduate scholarships for study at home or abroad"],
   ["ppost", "pstats", "pwrite", "pcvresp"],
   ["pneuro", "pendo", "plit", "pzot", "pdesign", "pcv"],
   [["In school", "Aim for strong grades. Ask a lecturer to supervise your project, and learn to run and write up a clean analysis."],
    ["SIWES", "Choose a research unit or a university lab. Ask whether you can help a postgraduate student with their project."],
    ["After graduation", "Look for Graduate Assistant posts and start an MSc, then a PhD. Join the Physiological Society of Nigeria to meet people in the field."]],
   "Universities do advertise Graduate Assistant and Assistant Lecturer posts in Physiology, but these routes rely on strong grades, an MSc and later a PhD. Pay and progression vary a lot by institution, so ask people in the department."),
 F("sportwell", "Exercise, sport and wellness",
   "Use physiology to improve fitness, recovery and performance.",
   ["Test fitness and body measurements",
    "Design exercise programmes for different clients",
    "Educate clients on training, recovery and safe limits",
    "Work with clinicians or physiotherapists when rehab is needed"],
   "A client arrives for a fitness review. You measure heart rate and blood pressure, test their endurance, and build a four-week plan around their goals. You note a reading that needs a doctor's attention and refer them before they start.",
   ["Fitness or wellness coach", "Exercise physiology assistant", "Sports academy trainer", "Corporate wellness assistant"],
   ["Gyms, fitness and wellness centres",
    "Sports academies and clubs",
    "Corporate wellness programmes",
    "Rehabilitation clinics, working alongside physiotherapists"],
   ["pex", "pvitals", "pbls", "pcvresp"],
   ["pcalc", "pneuro", "pendo", "pcv", "psales", "pnet"],
   [["In school", "Learn exercise physiology deeply: energy systems, heart rate zones and training load. Get CPR and first aid certified."],
    ["SIWES", "Try a gym, sports academy or rehabilitation clinic. Ask to shadow assessments and programme design."],
    ["After graduation", "Add a recognised fitness or exercise certification and build a client record. Be clear about your limits."]],
   "Exercise physiologist job ads in Nigeria often ask for Human Kinetics, Sports Science or Exercise Physiology degrees, so you will compete with them and usually need an extra certification. Physiotherapy is a separate regulated profession, so do not present yourself as a physiotherapist."),
 F("healthbiz", "Health business and sales",
   "Take your science into companies that sell tests, drugs and equipment.",
   ["Explain products to doctors, labs and pharmacists",
    "Support customers using diagnostic or monitoring devices",
    "Track orders, targets and customer feedback",
    "Or build a diagnostic or wellness service of your own"],
   "You visit three clinics, demonstrate a blood pressure monitor to a nurse and explain why accuracy matters. Back at the office you update your orders and send a follow-up quote to a diagnostic centre.",
   ["Medical or pharma sales representative", "Product specialist", "Customer support for diagnostic devices", "Diagnostic or wellness centre assistant"],
   ["Pharmaceutical and biotech companies",
    "Diagnostic and medical equipment distributors",
    "Private labs and wellness centres",
    "Your own service, once you have experience and capital"],
   ["psales", "pcv", "pxl", "pnet"],
   ["pvitals", "pecg", "ppharm", "pwrite", "pbls", "psafe"],
   [["In school", "Build communication skills. Learn the products and devices used in clinics, and practise explaining them in plain language."],
    ["SIWES", "Try a pharma distributor, diagnostic company or private clinic. Notice how they win and keep customers."],
    ["After graduation", "Apply to sales and product support roles. Over time, look at managing accounts or starting a service."]],
   "Sales roles value communication and persistence as much as your science. Targets and pay structures vary by company, so ask how pay works before you accept."),
 F("furtherstudy", "Further study and switching",
   "Use physiology as a base for medicine, other health programmes or specialist study.",
   ["Plan an MSc or PhD in physiology or a related field",
    "Research routes into medicine or other health programmes",
    "Look at courses abroad and the funding available",
    "Prepare applications, references and a personal statement"],
   "You compare three programmes, check each entry requirement, and email a possible supervisor with a short summary of your project. You then ask your department head for a reference and draft your personal statement.",
   ["Postgraduate student", "Research student", "Applicant to professional programmes", "Scholarship applicant"],
   ["Universities in Nigeria with MSc and PhD programmes in physiology",
    "Postgraduate scholarships such as Commonwealth Scholarships",
    "Admissions offices of medical and other health schools",
    "Your department's senior lecturers and alumni"],
   ["ppost", "pwrite", "pstats", "pnet"],
   ["plit", "pdesign", "pcv", "pzot", "pcvresp", "pneuro"],
   [["In school", "Keep your grades strong, build a good project and ask lecturers early about postgraduate routes."],
    ["SIWES", "Work in a research unit or clinical setting that supports your later application."],
    ["After graduation", "Apply to postgraduate programmes or other professional courses. Keep your options open while you work."]],
   "Some graduates move into medicine or other health programmes, but admission routes and credit transfer differ by school and change over time. Confirm directly with each school's admissions office early, and do not rely on forum advice."),
]

# ---- quiz: letters map to fields via ab ----
ab = {"c": "clinphys", "r": "resinst", "a": "acad", "s": "sportwell", "b": "healthbiz", "f": "furtherstudy"}
for v in ab.values():
    assert v in {f["id"] for f in fields}

quiz = [
 {"q": "Which task could you happily do for hours?", "o": [
   ["Take measurements from people and explain what they mean", "c3 s1"],
   ["Run an experiment and record every result", "r3 a1"],
   ["Teach someone a hard idea until it clicks", "a3 b1"],
   ["Design a fitness or recovery plan for a person", "s3 c1"],
   ["Explain a product so a customer wants it", "b3"],
   ["Read papers and plan the next step in my studies", "f3 r1 a1"]]},
 {"q": "Where would you like to spend most of your working day?", "o": [
   ["In a hospital or diagnostic centre", "c3"],
   ["In a research lab or institute", "r3 a1"],
   ["At a university", "a3 f1"],
   ["In a gym, sports academy or clinic", "s3"],
   ["Out meeting customers and clients", "b3"],
   ["I plan to study further first", "f3"]]},
 {"q": "How do you feel about equipment and machines?", "o": [
   ["I enjoy learning to operate them properly", "c3 s1 r1"],
   ["Fine if they help an experiment", "r2 a1"],
   ["I prefer ideas and people to machines", "a2 b2 f1"],
   ["Good if I can explain them to others", "b2 c1"]]},
 {"q": "Which topic did you enjoy most?", "o": [
   ["Heart, lungs and circulation", "c3 s1"],
   ["Nerves and the brain", "c1 r2 a1"],
   ["Hormones and metabolism", "r2 f1 c1"],
   ["Muscle, exercise and the body in motion", "s3"],
   ["Drugs and how the body responds", "r2 b2"],
   ["Research methods and statistics", "r1 a2 f2"]]},
 {"q": "What matters most in a first job?", "o": [
   ["Learning a hands-on skill employers want", "c3 s1"],
   ["A chance to publish and study further", "r2 a2 f2"],
   ["Meeting people and earning on results", "b3 s1"],
   ["A stable path with a clear ladder", "a2 c2 f1"],
   ["Helping clients reach their goals", "s3 c1"]]},
 {"q": "How do you feel about detailed, repeatable work?", "o": [
   ["Happy when accuracy is what counts", "c3 r2"],
   ["I get restless without variety", "b2 s2"],
   ["I like it if it leads to a bigger puzzle", "r2 a2 f1"]]},
 {"q": "Which headline would you most like to be part of?", "o": [
   ["Clinic cuts waiting time for heart tests", "c3"],
   ["Nigerian team finds a new treatment lead", "r3 a1"],
   ["Local athletes improve with a new training plan", "s3"],
   ["Company launches a low-cost diagnostic device", "b3 c1"],
   ["Student wins a scholarship for a PhD abroad", "f3 a1"]]},
 {"q": "What do you plan to do after graduation?", "o": [
   ["Go straight into an MSc or PhD", "f3 a2 r2"],
   ["Work first, then decide", "c2 s2 b1"],
   ["Get certified in a practical skill and start earning", "s3 c2"],
   ["Join a company's graduate programme", "b3 c1"],
   ["Aim for a teaching or research post", "a3 r2"]]},
]

# validate quiz codes
for qi, q in enumerate(quiz):
    for opt in q["o"]:
        for tok in opt[1].split(" "):
            assert tok[0] in ab and tok[1:].isdigit(), (qi, tok)
assert len(quiz) == 8

quick = ["pxl", "pcv", "plit", "pstats", "pecg", "psiwes"]
for x in quick:
    assert x in sid

course = {
 "id": "physio",
 "name": "Physiology",
 "text": [
   ["Nigerian biochemistry undergraduates", "Nigerian physiology undergraduates"],
   ["Nigerian biochemistry students", "Nigerian physiology students"],
   ["first biochemistry job", "first physiology job"],
   ["Where biochemists work", "Where physiologists work"],
   ["Working biochemist", "Working physiologist"],
   ["See what biochemists", "See what physiologists"],
   ["Eight fields", "Six fields"],
 ],
 "quick": quick,
 "cats": ["All", "Digital", "Lab & quality", "Knowledge", "Career"],
 "skills": skills,
 "fields": fields,
 "ab": ab,
 "quiz": quiz,
}

# every skill used by some field
used = set()
for f in fields:
    used.update(f["core"]); used.update(f["help"])
unused = sid - used
print("unused skills:", sorted(unused))
print("skills:", len(skills), "fields:", len(fields), "quiz:", len(quiz))

out = sys.argv[1]
with open(out, "w") as fh:
    json.dump(course, fh, ensure_ascii=False, indent=1)
    fh.write("\n")
