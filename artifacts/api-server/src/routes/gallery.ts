import { Router, type IRouter } from "express";
import { ListGalleryItemsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const galleryItems = [
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=600&q=80",
    caption: "Children at our evening learning center in Nashik",
    projectId: 1,
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=600&q=80",
    caption: "A volunteer mentor conducting a session with students",
    projectId: 1,
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80",
    caption: "Doctor conducting free check-ups at our health camp",
    projectId: 2,
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1582560475093-ba66accbc424?w=600&q=80",
    caption: "Community members gathering for the Harit Bharat plantation drive",
    projectId: 3,
  },
  {
    id: 5,
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
    caption: "Skill development workshop participants in Solapur",
    projectId: 4,
  },
  {
    id: 6,
    imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80",
    caption: "Volunteers preparing meals for the Annadaan food drive",
    projectId: 5,
  },
  {
    id: 7,
    imageUrl: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=600&q=80",
    caption: "Women participants at a Sahara support group session",
    projectId: 6,
  },
  {
    id: 8,
    imageUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80",
    caption: "Food packets being distributed to families",
    projectId: 5,
  },
  {
    id: 9,
    imageUrl: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=600&q=80",
    caption: "Volunteers with sapling kits at the plantation drive",
    projectId: 3,
  },
  {
    id: 10,
    imageUrl: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&q=80",
    caption: "Eye testing underway at our rural health camp",
    projectId: 2,
  },
  {
    id: 11,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    caption: "A volunteer coordinator planning the next camp",
    projectId: null,
  },
  {
    id: 12,
    imageUrl: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600&q=80",
    caption: "Computer literacy session at our skill workshop",
    projectId: 4,
  },
];

router.get("/gallery", (_req, res) => {
  const data = ListGalleryItemsResponse.parse(galleryItems);
  res.json(data);
});

export default router;
