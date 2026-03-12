import SyllabusForm from "../components/syllabus-form";
import Curriculum from "@/app/api/curriculum";

export default async function EditSyllabusPage({ params }) {
    const data = await Curriculum.syllabus.detail(params.id);

    return (
        <SyllabusForm
            mode="edit"
            initialData={data}
            syllabusId={params.id}
        />
    );
}