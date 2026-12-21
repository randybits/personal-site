import { FolderCodeFilled } from '@mingcute/react/core-filled';

const projects = [
    { 
        name: "FacetimeHD Toggle", 
        description: "A gnome extension to load/unload the kernal module for intel macbook webcam driver.", 
        repo: "github.com/randybits/facetimehd-toggle",
    },
]

export default function Projects() {
    return (
        <div>
            <h1>Here are few of my works</h1>
            <div className="py-5">
                { projects.map((project) => {
                    return( 
                    <div className="flex flex-col border border-graphite p-4 md:p-6 bg-graphite/50  hover:bg-graphite/70">
                        <h2 className="text-amber font-bold mb-3">{project.name}</h2>
                        <p className="mb-3">{project.description}</p>
                        <div className="flex flex-row gap-1 max-md:bg-white/95 max-md:text-graphite self-start py-2 px-3 md:pl-0 max-md:active:scale-98 max-md:active:bg-white">
                            <FolderCodeFilled size={24} color="currentColor" title="github" />
                            <a className="hover:underline line-clamp-1" href={`https://${project.repo}`} target="_blank"><span className="max-md:hidden">{project.repo}</span><span className="md:hidden">source code</span></a>
                        </div>
                    </div>
                    ) 
                }) }
            </div>
        </div>
    )
}
