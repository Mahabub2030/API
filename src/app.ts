import express, { NextFunction ,Request,Response} from "express";
import cors from "cors";
import ErrorHandler from "./middleware/ErrorHandler";
import authRouter from "./modules/auth/auth.route";
import bookingRouter from "./modules/booking/booking.route";
import eventRouter from "./modules/event/event.route";

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
 res.status(200).json({ success: true, message: "API is running" });
});
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/booking", bookingRouter);
app.use("/api/v1/event", eventRouter);

app.use((req: Request, res: Response, next: NextFunction) => {
  const error = Object.assign(new Error(`Not Found - ${req.originalUrl}`), {
    statusCode: 404,
  });
  next(error);
});

app.use(ErrorHandler);
export default app;
