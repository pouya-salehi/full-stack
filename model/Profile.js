import { Schema, model, models } from "mongoose";

const profileSchema = new Schema(
  {
    title: { type: String, require: true },
    description: { type: String, require: true },
    location: { type: String, require: true },
    phone: { type: String, require: true },
    price: { type: Number, require: true },
    realState: { type: String, require: true },
    constructionDate: { type: Date, require: true },
    category: {
      type: String,
      require: true,
      enum: ["villa", "apartment", "store", "office"],
    },
    amenities: {
      type: [String],
      default: [],
    },
    rules: {
      type: [String],
      default: [],
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    published: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);
const Profile = models.Profile || model("Profile", profileSchema);
export default Profile;
