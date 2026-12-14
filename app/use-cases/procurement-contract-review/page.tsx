import UseCasePage from '@/components/use-case-page';
import { getUseCase } from '@/lib/use-cases';
import { buildUseCaseMetadata } from '@/lib/use-case-metadata';

const item = getUseCase('procurement-contract-review')!;
export const metadata = buildUseCaseMetadata(item);

export default function ProcurementContractReview() {
  return <UseCasePage item={item} />;
}
