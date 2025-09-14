import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import FormInput from "../components/FormInput";
import SubmitButton from "../components/SubmitButton";

type EventInput = { day: number; month: number; year: number };

function Evento() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<EventInput>({ mode: "onTouched" });

  const onSubmit: SubmitHandler<EventInput> = (data) => {
    navigate("/resultado-evento", { state: data });
  };

  return (
    <main className="bg-slate-800/60 rounded-3xl p-6 md:p-10 shadow-2xl border border-slate-700 w-full max-w-lg mx-auto mt-20">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <h2 className="text-center text-slate-300 mb-6 text-xl font-bold">Digite a data do evento</h2>
        <div className="grid grid-cols-3 gap-4">
          <FormInput id="day" label="Dia" placeholder="DD" register={register} error={errors.day} />
          <FormInput id="month" label="Mês" placeholder="MM" register={register} error={errors.month} />
          <FormInput id="year" label="Ano" placeholder="AAAA" register={register} error={errors.year} />
        </div>
        <div className="relative flex items-center my-16 md:my-8">
          <hr className="w-full border-slate-600" />
          <SubmitButton />
        </div>
      </form>
    </main>
  );
}

export default Evento;
