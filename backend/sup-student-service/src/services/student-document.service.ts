import moment from "moment";
import {
    findStudent
} from "../models/student.model"
import {
    DocumentListsSchema,
    DocumentDetailSchema,
    CreateDocumentSchema
} from "../validations/student-document.schema"

import {
    findStudentDocumentsWithCondition,
    findStudentDocument,
    createStudentDocument,
    updateStudentDocument
} from "../models/student_document.model"
import {
    findStudentRegistration,
    updateStudentRegistrationModel
} from "../models/student_registration.model"
import {
    createStudentRegistrationHistory
} from "../models/student_registration_history.model"
import {
    SRegHistoryChannels,
    SRegHistoryMethods,
    DocumentValidateEnum
} from "../generated/client"
import HttpError from "../utils/error-handler.utils"
import {
    mappingRgistrationPath
} from "../utils/mapping.utils"


function checkAllRequiredDocuments(
    uploadedDocs: { type: string }[],
    requiredTypes: string[]
): { isComplete: boolean; missing: string[] } {
    const uploadedTypes = new Set(uploadedDocs.map(d => d.type));
    const missing = requiredTypes.filter(t => !uploadedTypes.has(t));

    return {
        isComplete: missing.length === 0,
        missing
    };
}

async function getListDocument(params: DocumentListsSchema): Promise<any> {
    const {
        student_id
    } = params

    const where = {
        student_id
    }

    return await findStudentDocumentsWithCondition(where)
}

async function getStudentDocumentDetail(payload: DocumentDetailSchema): Promise<any> {
    const {
        student_id,
        type,
    } = payload;

    return await findStudentDocument({
        student_id,
        type
    })
}
async function create(payload: CreateDocumentSchema, user_data: any): Promise<any> {
    const {
        student_id,
        type,
        url
    } = payload

    const isExistsDocument = await getStudentDocumentDetail({
        student_id,
        type
    })

    const student = await findStudent({
        id: student_id
    })

    const documentRequirements = [
        "KK",
        "KTP",
        "NISN",
    ];

    const registrations = await findStudentRegistration({
        student_id
    })

    if (!registrations)
        throw new HttpError("No Registration found", 400);

    const registrationPathhMap = await mappingRgistrationPath(user_data?.school_id)
    const registrationPath = registrationPathhMap[registrations?.registration_path]

    const isPrestasi = /prestasi|akademik|akademi|akademis/i.test(registrationPath?.name?.toLowerCase() || "")
    if (isPrestasi) documentRequirements.push("RAPOR")
    if (["tahfidz", "tahfiz"].some(keyword =>
        registrationPath?.name?.toLowerCase().includes(keyword.toLowerCase())
    )) {
        documentRequirements.push("TAHFIDZ_SERTIFIKAT")
    }

    const isParabekRegPath = registrationPath?.name.toLowerCase() === 'parabek';
    if (isParabekRegPath) documentRequirements.push("PARABEK")

    let result = {}
    if (isExistsDocument) {
        await createStudentRegistrationHistory({
            student_id: student_id,
            title: `Pembaruan Dokumen`,
            channel: SRegHistoryChannels.DOCUMENT,
            method: SRegHistoryMethods.RECEIVED,
            content: {
                subtitle: `Dokumen ${type} Berhasil diperbarui Orang Tua`,
                name: student?.name,
                nisn: student?.nisn
            },
            school_id: student?.school_id,
            created_by: user_data?.user_id || null,
            created_at: moment().toDate(),
        })

        result = await updateStudentDocument({
            url: url,
            updated_by: user_data?.user_id || null,
            updated_at: moment().toDate(),
        }, {
            id: isExistsDocument.id,
        })
    } else {
        await createStudentRegistrationHistory({
            student_id: student_id,
            title: `Unggah Dokumen`,
            channel: SRegHistoryChannels.DOCUMENT,
            method: SRegHistoryMethods.RECEIVED,
            content: {
                subtitle: `Dokumen ${type} Berhasil diunggah Orang Tua`,
                name: student?.name,
                nisn: student?.nisn
            },
            school_id: student?.school_id,
            created_by: user_data?.user_id || null,
            created_at: moment().toDate(),
        })

        result = await createStudentDocument({
            student_id,
            type,
            url,
            updated_by: user_data?.user_id || null,
            updated_at: moment().toDate(),
        })
    }

    const documentUploaded = await findStudentDocumentsWithCondition({
        student_id
    })

    const { isComplete, missing } = checkAllRequiredDocuments(
        documentUploaded,
        documentRequirements
    );

    if (isComplete) {
        await updateStudentRegistrationModel({
            is_document_validated: DocumentValidateEnum.PENDING,
            document_reject_note: null,
            rejected_by: null
        }, {
            student_id
        })
    }

    return result;
}

const studentDocumentService = {
    getListDocument,
    create
}

export default studentDocumentService;