export interface CoverLetterInput {
    name: string
    skills: string
    JobTitle: string
    company: string
    jobDescription: string
}
export interface CoverLetterOutput {
    CoverLetter: string
    subject: string
    tips: string[]
}