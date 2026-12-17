import data from '../data/project.json'
export function getProject(){
    return data
}

export function getSingleProject(project_name:string){
    return data.find((d)=> d.project_name===project_name)
}