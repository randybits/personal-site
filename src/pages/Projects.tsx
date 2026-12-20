import { Github2Filled } from '@mingcute/react/core-filled';
import { FolderCodeRegular } from '@mingcute/react/core-regular';
import { FolderCodeFilled } from '@mingcute/react/core-filled';
import { GithubRegular } from '@mingcute/react/core-regular';

const projects = [
    { 
        name: "FacetimeHD Toggle", 
        description: "A gnome extension to load/unload the kernal module for intel macbook webcam driver.", 
        repo: "https://github.com/randybits/facetimehd-toggle",
    },
]

export default function Projects() {
    return (
        <div>
            <h1>Here are few of my works</h1>
            <div className="py-5">
                { projects.map((project) => {
                    return( 
                    <div className="border border-amber py-4 px-6 bg-graphite/50  hover:bg-graphite/70">
                        <h2 className="text-amber font-bold">{project.name}</h2>
                        <p>{project.description}</p>
                        <div className="flex flex-row gap-1 pt-5 items-center">
                            <FolderCodeFilled size={24} color="currentColor" title="github" />
                            <a className="hover:underline" href={project.repo} target="_blank">{project.repo}</a>
                        </div>
                    </div>
                    ) 
                }) }
            </div>
        </div>
    )
}
