import { useTranslation } from "react-i18next";
import React from "react";

export default function Home() {
  const{t,i18n} = useTranslation();

const changeLanguage = (language) => {
  i18n.changeLanguage(language);
  localStorage.setItem("language", language);
};

  const [form, setForm] = React.useState(() => {
  const savedForm = localStorage.getItem("grades");
  return savedForm ? JSON.parse(savedForm) : [];
});

React.useEffect(() => {
  localStorage.setItem("grades", JSON.stringify(form));
}, [form]);

 
const handleSubmit = (e) => {
  e.preventDefault();
  const data = new FormData(e.target);

  setForm(prev => [...prev, {
    materie: data.get("materie"),
    nota: Number(data.get("nota")),
    credite: Number(data.get("credit")),
    pondere: (Number(data.get("nota")) / 10) * 100,
  }]);

  e.target.reset();
};

const totalCredite = form.reduce((s, i) => s + i.credite, 0);

const notaFinala = form.length
  ? form.reduce((s, i) => s + i.nota * i.credite, 0) / totalCredite
  : null;

const pondereFinala = form.length
  ? form.reduce((s, i) => s + i.pondere * i.credite, 0) / totalCredite
  : null;

  return (
    <>
     <header className="w-full min-h-[80px] flex flex-col sm:flex-row items-center justify-between gap-4 py-4 text-white">
  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-sans text-center sm:text-left">
    {t("title")}
  </h1>

  <div className="flex items-center gap-1 rounded-xl bg-(--color-card) p-1 shrink-0">
    <button
      onClick={() => changeLanguage("ro")}
      className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
        (i18n.resolvedLanguage || i18n.language || "").startsWith("ro")
          ? "bg-[#0f7b6c] text-white shadow-sm"
          : "text-white hover:bg-white hover:text-[#12263a]"
      }`}
    >
      RO
    </button>
    <button
      onClick={() => changeLanguage("en")}
      className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
        (i18n.resolvedLanguage || i18n.language || "").startsWith("en")
          ? "bg-[#0f7b6c] text-white shadow-sm"
          : "text-white hover:bg-white hover:text-[#12263a]"
      }`}
    >
      EN
    </button>
  </div>

</header>
      <main className="flex flex-col w-full gap-[2rem]">

        <section className="flex flex-row max-sm:flex-col w-full p-[2rem] items-start justify-between rounded-xl 
        border border-(--color-line) bg-(--color-card) max-sm:items-center max-sm:justify-center max-sm:gap-[2rem] ">
          <section className="flex flex-row gap-[2rem]
          max-sm:flex-col">
          <div className="flex flex-col items-start justify-start gap-[1rem]
          max-sm:items-center justify-center">
            <h3 className="text-muted">{t("sub-info")}</h3>
            <h2 className="text-white text-6xl">
               {pondereFinala!=null ? pondereFinala.toFixed(2) + "%" : "-"}
            </h2>
          </div>
          <div className="flex flex-col items-start justify-start gap-[1rem]
           max-sm:items-center justify-center">
            <h3 className="text-muted">{t("sub-final-grade")}</h3>
            <h2 className="text-white text-6xl">
              {notaFinala!=null ? notaFinala.toFixed(2) : "-"}</h2>
          </div>
          </section>
          <button className={`p-[0.5rem] rounded-3xl ${notaFinala == null
           ? "text-(--color-muted) bg-(--color-line)" : notaFinala >= 5 ? "text-green-700 bg-green-100"
           : "text-red-700 bg-red-100"}`}>
          {notaFinala == null ? t("status") : notaFinala >= 5 ? t("success") : t("failed")}
          </button>
       </section>
      <section className="flex w-full flex-row align-start justify-between gap-[5rem]
      max-sm:flex-col">
          <form action="" onSubmit={handleSubmit} className="w-[40%] flex flex-col items-start justify-start gap-[1rem]
           border h-[500px] border-(--color-line) bg-(--color-card) p-[2rem] rounded-xl text-white
           max-sm:w-full">
            <h3 className="font-bold">{t("addGrade")}</h3>
            <label htmlFor="materie" className="text-(--color-muted)">{t("subject")}</label>
            <input type="text" name="materie" id="materie" placeholder={t("input")} required
            className=" w-full p-[1rem] rounded-xl bg-(--color-bg) border border-(--color-line)
            " minLength={3} maxLength={50}/>
            <label htmlFor="nota" className="text-(--color-muted)">{t("grade")}</label>
            <input type="number" name="nota" id="nota" placeholder="1" required 
             className="w-full p-[1rem] rounded-xl bg-(--color-bg) border border-(--color-line)"
            min="1" max="10" step="0.01"/>
            <label htmlFor="credit" className="text-(--color-muted)">{t("credit")}</label>
            <input type="number" name="credit" id="credit" placeholder="4" required 
             className="w-full p-[1rem] rounded-xl bg-(--color-bg) border border-(--color-line)"
            min="2" max="7" />
            <button type="submit" className="w-full p-[1rem] rounded-xl bg-(--color-accent)
            text-(--color-bg) font-bold">{t("addGrade")}</button>
          </form>
        <section className="flex flex-1 flex-col items-start justify-start gap-[1rem]
           border border-(--color-line) bg-(--color-card) p-[2rem] rounded-xl text-white">
            <div className="flex w-full items-center justify-between flex-row">
              <h3 className="font-bold">{t("grades")}</h3>
              <button className="p-[0.5rem] rounded-xl border  border-(--color-line) cursor-pointer
              hover:bg-red-500 transition-colors 300"
              onClick={()=> setForm([])}>{t("deleteAll")}</button>
            </div>
      <table className="w-full border-collapse">
         <thead>
  <tr className="border-b border-(--color-line)">
    <th className="w-[40%] py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-(--color-muted)">
      {t("subject")}
    </th>

    <th className="py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-(--color-muted)">
      {t("grade")}
    </th>

    <th className="py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-(--color-muted)">
      {t("percentage")}
    </th>

    <th className="py-3 sm:py-4"></th>
  </tr>
</thead>
  <tbody>
    {form.map((item, index) => (
      <tr key={index} className="border-b border-(--color-line) hover:bg-(--color-bar-bg) transition-colors">
        <td className="py-4 text-left font-medium text-(--color-ink)">
          {item.materie}
        </td>
        <td className="py-4 text-center">
          <span className="rounded-lg bg-(--color-bar-bg) px-3 py-1 font-semibold">
            {item.nota}
          </span>
        </td>
        <td className="py-4 text-right text-(--color-muted)">
         {item.pondere.toFixed(2)}%
        </td>
        <td className="py-4 text-right">
          <div className="flex justify-end gap-2">
            <button className="rounded-lg px-3 py-2 text-sm text-(--color-err) hover:bg-red-100 transition-colors"
            onClick={() => setForm(form.filter((_, i) => i !== index))}>{t("deleteAll")}
            </button>
          </div>
        </td>
      </tr>
    ))}
    {form.length===0 && 
    <tr>
      <td colSpan="4" className="py-8 text-center text-(--color-muted)" ><p>{t("noGrades")}</p></td>
    </tr>
  } 
  </tbody>
</table>
           <div className="w-full" style={{ marginTop: "24px" }}>
  <div className="flex justify-between text-sm">
    <span>{t("progress")}</span>
    <span>
        {pondereFinala !== null ? `${pondereFinala.toFixed(2)}%` : "0%"}
    </span>
  </div>

  <div style={{ marginTop: "16px" }} className="w-full h-3 bg-(--color-bar-bg) rounded-full overflow-hidden">
    <div
      className="h-full bg-(--color-accent) rounded-full transition-all duration-300"
      style={{width: `${pondereFinala !== null ? pondereFinala : 0}%`}}
    />
  </div>
</div>
        </section>
      </section>
      </main>
    </>
  );
}
