import { SlotManagement } from "./SlotManagement";

export default {
  title: "Components/SlotManagement",
  component: SlotManagement,
};

export const Primary = () => (
  <div style={{ padding: 16 }}>
    <SlotManagement />
  </div>
);
