import { Metadata } from "next";
import { ConsentPageClient } from "@/app/soglasie-na-obrabotku-personalnyh-dannyh/ConsentPageClient";

export const metadata: Metadata = {
  title: "Согласие на обработку персональных данных",
  description:
    "Согласие на обработку персональных данных ООО «Камвек»: какие данные из заявки мы берём, зачем, куда отправляем и как отозвать согласие.",
  alternates: {
    canonical: "https://kamen-veka.ru/soglasie-na-obrabotku-personalnyh-dannyh",
  },
};

export default function ConsentPage() {
  return <ConsentPageClient />;
}
