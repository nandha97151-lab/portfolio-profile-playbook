import { projects } from "@/data/portfolio-data";
import SplitSection from "@/components/ui/split-section";

/**
 * WorkSection Component
 * Split layout showcasing selected projects
 */
export default function WorkSection() {
  return (
    <SplitSection title="Projects" id="work">
      <div className="space-y-16 md:space-y-20">
        {projects.map((project, index) => {
          return (
            <div key={project.id}>
              {index > 0 && <hr className="border-t border-foreground/15 mb-16 md:mb-20" />}
              <div className="space-y-3">
                <h3 className="text-large leading-tight">
                  {project.name}
                </h3>
                <p className="text-body leading-relaxed mt-6">
                  {project.description}
                </p>
                <p className="text-small leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">Tech:</span> {project.techStack.join(" · ")}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </SplitSection>
  );
}
