import { getSingleProject } from "@/app/hook/getProject";
import ProjectCardStack from "@/app/ui/component/projectCardStack";
import { Figma, Github } from "@boxicons/react";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type ProjectPageProps = {
    params: Promise<{ id: string }>;
};

const ProjectPageLoading = () => (
    <main className="flex min-h-svh w-full flex-col items-center justify-center gap-8 p-6" aria-busy="true" aria-label="Chargement du projet">
        <div className="h-12 w-48 animate-pulse rounded-lg bg-foreground/10" />
        <div className="h-[min(68svh,560px)] min-h-[360px] w-[90%] max-w-[420px] animate-pulse rounded-3xl bg-foreground/10" />
        <div className="h-20 w-[min(90%,500px)] animate-pulse rounded-lg bg-foreground/10" />
    </main>
);

const ProjectPageContent = async ({ params }: ProjectPageProps) => {
    const {id}= await params
    const currentProject = getSingleProject(id)
    if (!currentProject) notFound()

    const galleryImages = currentProject.views.length > 0
        ? currentProject.views
        : [currentProject.image]
    return (
        <div className="w-full h-svh flex flex-col items-center justify-start gap-10">
            <div className="flex items-center gap-3">
                <h1 className="font-offBit-bold md:text-7xl text-5xl">{id}</h1>
                <div className={`border rounded-full py-1 px-2 text-sm ${currentProject?.state==='dev'?'border-primary text-primary':'border-green-700 text-green-700'}`}>
                    {currentProject?.state==='dev'?'In development':'In production'}
                </div>
            </div>
            {/* galerie of project ai(images=> currentProject.views)*/}
            <div>
                <ProjectCardStack images={galleryImages} projectName={currentProject.name}/>
            </div>
            {/* description */}
            <div className="md:w-[500px] w-[95%]">
                <h3 className="font-bold text-5xl font-Galgo tracking-[1px]">Project description</h3>
                <p className="mt-5">{currentProject.description}</p>
            </div>
            <div className="md:w-[500px] w-[95%]">
                <h3 className="font-bold text-5xl font-Galgo tracking-[1px]">Stacks</h3>
                <p className="mt-5">{currentProject.stack.join(', ')}</p>
            </div>
            <div className=" md:w-[500px] w-[95%] pb-3">
                <h3 className="font-bold">Links</h3>
                <div className='flex gap-6 items-center justify-start mt-2'>
                    <button className="cursor-pointer"><Github/></button>
                    <button className="cursor-pointer"><Figma/></button>
                </div>
            </div>
        </div>
    )
}

const GetSimpleProject = ({ params }: ProjectPageProps) => (
    <Suspense fallback={<ProjectPageLoading />}>
        <ProjectPageContent params={params} />
    </Suspense>
);

export default GetSimpleProject;
