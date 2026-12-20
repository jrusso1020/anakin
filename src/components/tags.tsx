import { tagPath } from "@/lib/tags"
import { badgeVariants } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Props {
  tags: string[]
}

const TagsComponent = ({ tags }: Props) => (
  <div className="flex flex-wrap gap-2">
    {tags.map((tag, index) => (
      <a
        key={`tag-${index}`}
        href={tagPath(tag)}
        className={cn(
          badgeVariants({ variant: "outline" }),
          "transition-colors duration-200 hover:bg-primary hover:text-primary-foreground hover:border-primary border-border"
        )}
      >
        {tag}
      </a>
    ))}
  </div>
)

export default TagsComponent
