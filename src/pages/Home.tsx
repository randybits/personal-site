
export default function Home() {
    return (
        <div>
            <p className="text-2xl font-bold pb-5">Yahello!!</p>
            <h1>I'm <span className="font-bold hover:underline decoration-peach text-peach hover:bg-peach/15">
            Randy</span>, a compter nerd interested in poking into complex systems and 
            crafting minimal yet productive tools for making developers' lives easier.</h1><br/>

            <h2 className="mb-2 font-bold">Tools I use for everday dev tasks:</h2>
            <ul className="space-y-0.5">
                <li>{`> OS: GNU+Linux Distro (these days Fedora workstaion)`}</li>
                <li>{`> Editor: Neovim`}</li>
                <li>{`> Shell: Bash`}</li>
                <li>{`> Terminal multiplexer: Tmux`}</li>
                <li>{`> VCS: Git`}</li>
            </ul>

            <br/><p>Outside programming, i spent most of time making my linux workflow clean and 
            faster(or the better word is ricing terminal ig), reparing friends' computers, helping
            people to transition to linux and watching movies and listening music.</p><br/>

            <p>As a kid, i used to play a lot of computer games and would always
            love to chat anything related to them with anyone. Stories, levels, graphics cards, processors,
            motherboards, SSE4.1, SIMD, DX10 to DX11 transition, graphic settings, demo scene, scene groups you name it!</p><br/>

            <h2 className="mb-2 font-bold">Here are some of my favorite games:</h2>
            <ul className="space-y-0.5">
                <li>{`> Need for Speed (`}<span className="italic">all titles from Underground to Rival</span>s)</li>
                <li>{`> L. A. Noire`}</li>
                <li>{`> Life is Strange`}</li>
                <li>{`> Crysis trilogy`}</li>
                <li>{`> Assasin's creed (`}<span className="italic">all titles from 1 to Black Flag</span>)</li>
                <li>{`> GTA Games (all major titles from Vice City to Five)`}</li>
            </ul>

        </div>
    )
}
