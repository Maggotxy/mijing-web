import UseCasePage from '@/components/use-case-page';
import { getUseCase } from '@/lib/use-cases';
import { buildUseCaseMetadata } from '@/lib/use-case-metadata';

const item = getUseCase('sales-contract-review')!;
export const metadata = buildUseCaseMetadata(item);

export default function SalesContractReview() {
  return <UseCasePage item={item} />;
}
