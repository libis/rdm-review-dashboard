

export interface IssueDefinition {
    id: string, 
    category: string,
    script: string, 
    title: string,
    overview_header: string,
    overview_content: string,
    all_results_header: string,
    tips_header: string,
    tips_content: string,
    display_in_tips: string,
    no_result_warning?: string,
}


export interface CheckResult {
    result: boolean|null, 
    warning: string|null,
}

export interface Issue {
    id: string,
    definition: IssueDefinition,
    result: CheckResult | null,
}

