import {
  PageContainer,
  PageContainerInner,
  Panel,
  PanelHeader,
  PanelTitle,
} from "@/components/common/panel";

/** Standard wrapper for a subpage: bordered screen column with a page title. */
export function SubPage({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="max-w-screen overflow-x-clip px-2">
      <PageContainer>
        <PageContainerInner>
          <Panel>
            <PanelHeader className="py-6">
              <div>
                <PanelTitle>{title}</PanelTitle>
                {description && (
                  <p className="mt-1 text-muted-foreground">{description}</p>
                )}
              </div>
            </PanelHeader>
          </Panel>
          {children}
        </PageContainerInner>
      </PageContainer>
    </main>
  );
}
