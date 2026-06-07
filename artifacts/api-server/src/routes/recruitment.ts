import { Router, type IRouter } from "express";
import { ListRecruitmentRolesResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const roles = [
  {
    id: 1,
    title: "Field Volunteer",
    department: "Operations",
    commitment: "4–6 hours/week",
    isOpen: true,
    description:
      "Join our ground team for on-site drives including food distribution, health camps, and plantation activities. Ideal for those who love hands-on work.",
    skills: ["Teamwork", "Physical fitness", "Empathy"],
  },
  {
    id: 2,
    title: "Social Media & Content Creator",
    department: "Communications",
    commitment: "3–5 hours/week",
    isOpen: true,
    description:
      "Help us tell our story through compelling Instagram posts, reels, and captions. Document our drives and spread our message to a wider audience.",
    skills: ["Instagram", "Canva", "Photography", "Copywriting"],
  },
  {
    id: 3,
    title: "Fundraising Coordinator",
    department: "Finance",
    commitment: "5–8 hours/week",
    isOpen: true,
    description:
      "Identify, approach, and build relationships with donors and sponsors. Help us secure the resources needed to scale our impact.",
    skills: ["Communication", "Persuasion", "Excel", "Networking"],
  },
  {
    id: 4,
    title: "Event & Logistics Manager",
    department: "Operations",
    commitment: "Variable (event-based)",
    isOpen: true,
    description:
      "Plan and coordinate our drives from start to finish — sourcing supplies, managing timelines, and ensuring smooth execution on the day.",
    skills: ["Organisation", "Problem-solving", "Vendor management"],
  },
];

router.get("/recruitment-roles", (_req, res) => {
  const data = ListRecruitmentRolesResponse.parse(roles);
  res.json(data);
});

export default router;
