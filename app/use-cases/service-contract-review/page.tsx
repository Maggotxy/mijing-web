import UseCasePage from '@/components/use-case-page';
import { getUseCase } from '@/lib/use-cases';
import { buildUseCaseMetadata } from '@/lib/use-case-metadata';

const item = getUseCase('service-contract-review')!;
export const metadata = buildUseCaseMetadata(item);

export default function ServiceContractReview() {
  return <UseCasePage item={item} />;
}
