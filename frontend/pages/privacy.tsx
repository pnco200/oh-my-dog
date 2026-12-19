/* eslint-disable react/no-unescaped-entities */
import { 
    Button, Grid, List, ListItem, Table, TableHead, 
    TableCell, TableRow, TableBody, Typography, useMediaQuery
} from "@mui/material";
import { useRouter } from 'next/router';

const btnStyle = {
    fontFamily: "Roboto !important",
    color: "black !important",
    backgroundColor: "#5ABB86 !important",
    borderRadius: '0.375rem',
    position: 'fixed',
    left: 'auto',
    right: 'auto',
    width: '6.68rem',
    height: '2.81rem',
    border: 'none',
    fontStyle: 'normal',
    fontWeight: '600',
    fontSize: '0.85rem',
    lineHeight: '1.25rem',
    marginTop: '1rem',
    marginLeft: '1rem',
    zIndex: 1,
    outline: 'none',
    '&:hover': {
        color: "black !important",
        backgroundColor: "#5ABB86 !important",
    },
    '&:focus': {
        outline: 'none !important',
    },
};

const alignCenter = { 
    display: 'flex', 
    alignContent: 'center', 
    justifyContent: 'center' 
};

const defaultFont = {
    fontSize: "1rem !important", 
    color: "white !important"
};

const justifyEnd = { 
    display: 'flex', 
    justifyContent: 'flex-end', 
    marginRight: '1rem' 
};

const tableStyleRow = {
    '&.MuiTableCell-root': {
        backgroundColor: "#5ABB86 !important",
        color: "white !important"
    }
};

const tableStyleColumn = {
    '&.MuiTableCell-root': {
        backgroundColor: "black !important",
        color: "white !important"
    }
};

export async function getStaticProps() {
    return {
        // will be passed to the page component as props
        props: {},
    };
};

export default function Privacy() {
    const isMobile = useMediaQuery('(max-width: 767px)');
    const router = useRouter();

    function goBack() {
        router.back();
    };
    
    return (
        <Grid container sx={{backgroundColor: "black !important", color: "white !important"}}>
            <Grid item container sx={{ marginBottom: '1rem' }}>
                <Grid item xs={3} sm={3} md={3} lg={3} xl={3}>
                    <Button onClick={goBack} sx={btnStyle}>
                        GO BACK
                    </Button>
                </Grid>
                <Grid item xs={9} sm={9} md={9} lg={9} xl={9} />
            </Grid>
            <Grid container mb={15}>
                {/* LEFT SIDE */}
                <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} />
                {/* CENTER */}
                <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                    {/* TITLE & SUBTITLE */}
                    <Grid container sx={alignCenter} mt={4}>
                        <img
                            src={process.env.NEXT_PUBLIC_APP_LOGO}
                            alt='THCARD Logo'
                            style={{ 
                                height: isMobile ? "6rem" : "8rem", 
                                width: 'auto'
                            }}
                        />
                        <Grid container sx={alignCenter} mt={4}>
                            <Typography fontWeight="bold">PRIVACY POLICY</Typography>
                        </Grid>
                    </Grid>
                    {/* INTRO */}
                    <Grid container mt={2}>
                        <Typography fontWeight="bold" sx={defaultFont}>
                            Last updated: 24 April 2023
                        </Typography>
                    </Grid>
                    <Grid container mt={2}>
                        <Typography sx={defaultFont}>
                            We are committed to respecting your privacy and protecting your personal data. This
                            privacy and cookie policy sets out how we use data relating to you and applies
                            to all use of your personal data by OLDPORT LTD, a limited company
                            registered in the Republic of Ireland with company Number 708685, with the registered
                            office address of 32 Washington Street, Cork, Ireland, T12T880.
                            <Typography variant="body1" />
                            <Typography variant="body1" />
                            This Policy sets out the basis on which personal data will be processed by us. This Policy
                            applies to personal data we may collect from you, or that you provide to us, through or
                            in connection with our Platform, as available at
                            <a href='www.thcard.io' target='_blank'> www.thcard.io</a>. Through
                            our Platform, from time to time and subject to our Terms and Conditions available
                            at <a href='/terms' target='_blank'>THCard</a>, we allow users to purchase and display
                            certain identifiable, non-fungible, non-replicable and non-severable cryptographic assets
                            recorded by way of distributed ledger technology. The Assets are used as proof
                            of authenticity and ownership over the rights vested in and to certain digital content,
                            including but not limited to: graphical representations, illustrations, photographs, recordings, 
                            sound tracks, audio visual material, interactive content (including video game assets), and
                            literary works of any kind.
                            <Typography variant="body1" />
                            <Typography variant="body1" />
                            Please read the Policy carefully to understand our views and practices regarding your
                            personal data on the Platform.
                            <Typography variant="body1" />
                            <Typography variant="body1" />
                            We will only collect and process information about you in accordance with this Policy and
                            we will only use information collected about you in accordance with applicable data
                            protection laws including without limitation the Data Protection Act 2018 and the UK
                            GDPR (as defined in the Data Protection Act 2018). Where we decide the purpose or
                            means for the processing of the personal data that you provide when using the Platform,
                            we are the “data controller”.
                            <Typography variant="body1" />
                            <Typography variant="body1" />
                            You have the right to object to the processing of your personal data, including where
                            your personal data is being processed for direct marketing purposes. Further information
                            on this right, and your other rights, is set out below.
                            If you have any concerns over privacy, or this Policy, contact us 
                            at <a href='info@thcard.io' target='_blank'>info@thcard.io</a>.
                        </Typography>
                    </Grid>
                    {/* HOW WE COLLECT AND USE YOUR PERSONAL DATA */}
                    <Grid container mt={3}>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>1.</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography fontWeight="bold" sx={defaultFont}>
                                How we collect and use your personal data
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container mt={3}>
                        <Table sx={{border: "1px solid white"}}>
                            <TableHead sx={{display: "table-header-group !important"}}>
                                <TableRow>
                                    <TableCell sx={tableStyleRow}>Your data</TableCell>
                                    <TableCell sx={tableStyleRow}>How we use it</TableCell>
                                    <TableCell sx={tableStyleRow}>Third Party Recipients</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow>
                                    <TableCell sx={tableStyleColumn}>
                                        Platform support / enquiry<Typography variant="body1" />
                                        information (information we<Typography variant="body1" />
                                        receive when you access the<Typography variant="body1" />
                                        Platform, and/or in touch with<Typography variant="body1" />
                                        us via our Platform):<Typography variant="body1" />
                                        <Typography variant="body1" />
                                        ● Contact details (email);
                                        <Typography variant="body1" />
                                        <Typography variant="body1" />
                                        ● MetaMask address; and
                                        <Typography variant="body1" />
                                        <Typography variant="body1" />
                                        ● Other personal data you<Typography variant="body1" />
                                        may send to us.
                                        <Typography variant="body1" />
                                    </TableCell>
                                    <TableCell sx={tableStyleColumn}>
                                        In line with the legitimate interest<Typography variant="body1" />
                                        we have in promoting our<Typography variant="body1" />
                                        business, we will process your<Typography variant="body1" />
                                        enquiries to provide you with<Typography variant="body1" />
                                        information about the services we<Typography variant="body1" />
                                        offer. We may also use the email<Typography variant="body1" />
                                        address you provide to us to<Typography variant="body1" />
                                        confirm successful purchase of<Typography variant="body1" />
                                        your right to mint the NFT (if any).<Typography variant="body1" />
                                        This might include replying to your<Typography variant="body1" />
                                        enquiry. We may also process<Typography variant="body1" />
                                        enquiries to take steps you ask of<Typography variant="body1" />
                                        us with a view to entering into an<Typography variant="body1" />
                                        agreement to provide you with our<Typography variant="body1" />
                                        services.<Typography variant="body1" />
                                        You are under no obligation to<Typography variant="body1" />
                                        provide us with any details, but if<Typography variant="body1" />
                                        you don’t provide all relevant<Typography variant="body1" />
                                        information, we may not be able to<Typography variant="body1" />
                                        help.<Typography variant="body1" />
                                    </TableCell>
                                    <TableCell sx={tableStyleColumn}>
                                        Third parties who<Typography variant="body1" />
                                        provide us with<Typography variant="body1" />
                                        services, such as<Typography variant="body1" />
                                        for analytics,<Typography variant="body1" />
                                        advertising or<Typography variant="body1" />
                                        attribution, may<Typography variant="body1" />
                                        receive this<Typography variant="body1" />
                                        information.<Typography variant="body1" />
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell sx={tableStyleColumn}>
                                        Platform analytics and usage<Typography variant="body1" />
                                        information (collected<Typography variant="body1" />
                                        automatically when you access<Typography variant="body1" />
                                        and use the Platform):<Typography variant="body1" />
                                        <Typography variant="body1" />
                                        ● IP address;<Typography variant="body1" />
                                        <Typography variant="body1" />
                                        ● Location (country and<Typography variant="body1" />
                                        city);<Typography variant="body1" />
                                        <Typography variant="body1" />
                                        ● IDFA and/or AAID<Typography variant="body1" />
                                        (advertising-related<Typography variant="body1" />
                                        identifying data);<Typography variant="body1" />
                                        <Typography variant="body1" />
                                        ● Unique device ID, hardware<Typography variant="body1" />
                                        manufacturer and model;<Typography variant="body1" />
                                        <Typography variant="body1" />
                                        ● Operating system and<Typography variant="body1" />
                                        version.
                                        <Typography variant="body1" />
                                    </TableCell>
                                    <TableCell sx={tableStyleColumn}>
                                        We may collect this data so that<Typography variant="body1" />
                                        we can understand usage of our<Typography variant="body1" />
                                        Platform, analyse and improve our<Typography variant="body1" />
                                        Platform and develop new services<Typography variant="body1" />
                                        or new parts thereof. In some<Typography variant="body1" />
                                        cases it may also help us to<Typography variant="body1" />
                                        identify problems (e.g. bugs or<Typography variant="body1" />
                                        problems interfering with the<Typography variant="body1" />
                                        access to and use of the Platform<Typography variant="body1" />
                                        as intended).<Typography variant="body1" />
                                        In many cases the data would be<Typography variant="body1" />
                                        aggregated and/or anonymised so<Typography variant="body1" />
                                        that it would not identify you.<Typography variant="body1" />
                                        To the extent this data includes<Typography variant="body1" />
                                        your personal data, we rely upon<Typography variant="body1" />
                                        your prior consent for us to<Typography variant="body1" />
                                        process it for our analytics and<Typography variant="body1" />
                                        research and development<Typography variant="body1" />
                                        purposes. You can withdraw your<Typography variant="body1" />
                                        consent at any time by contacting<Typography variant="body1" />
                                        us.<Typography variant="body1" />
                                    </TableCell>
                                    <TableCell sx={tableStyleColumn}>
                                        Third parties who<Typography variant="body1" />
                                        provide us with<Typography variant="body1" />
                                        services, such as<Typography variant="body1" />
                                        for analytics,<Typography variant="body1" />
                                        advertising or<Typography variant="body1" />
                                        attribution, may<Typography variant="body1" />
                                        receive this<Typography variant="body1" />
                                        information.<Typography variant="body1" />
                                        Please see our<Typography variant="body1" />
                                        Cookie Policy<Typography variant="body1" />
                                        (below), as<Typography variant="body1" />
                                        available at<Typography variant="body1" />
                                        <a href='/terms' target='_blank'>Big Fan</a>, 
                                        for the<Typography variant="body1" />
                                        list of our<Typography variant="body1" />
                                        partners.<Typography variant="body1" />
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </Grid>
                    {/* YOUR RIGHTS IN RELATION TO YOUR PERSONAL DATA */}
                    <Grid container mt={2}>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>2.</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography fontWeight="bold" sx={defaultFont}>
                                Your Rights In Relation To Your Personal Data
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>2.1</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                You have certain rights over the way we process personal data relating to you.
                                We aim to comply without undue delay, and within one month at the latest, in
                                response to any requests submitted by you to us:
                                <Typography variant="body1" />
                                <Typography variant="body1" />
                                <List>
                                    <ListItem>
                                        for a copy of personal data we are processing about you and/or to have
                                        inaccuracies corrected;
                                    </ListItem>
                                    <Typography variant="body1" />
                                    <ListItem>
                                        to restrict, stop processing, or to delete your personal data;
                                    </ListItem>
                                    <Typography variant="body1" />
                                    <ListItem>
                                        for a machine-readable copy of your personal data, which you can use
                                        with another service provider. Where it is technically feasible, you can
                                        ask us to send this information directly to another provider if you
                                        prefer; and
                                    </ListItem>
                                    <Typography variant="body1" />
                                    <ListItem>
                                        to make a complaint to a data protection regulator. You may contact
                                        them at: 
                                        <a 
                                            href='https://ico.org.uk/make-a-complaint/' 
                                            target="_blank" 
                                            rel="noreferrer"
                                        > 
                                            {` https://ico.org.uk/concerns/.`}
                                        </a>
                                    </ListItem>
                                </List>
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>2.2</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                To make a request in relation to any of the aforementioned rights, 
                                please send your request to
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>2.3</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                You may request deletion of your personal data by sending an e-mail to . Please
                                note that some information may remain in our private records after deletion. We
                                may use any aggregated data derived from or incorporating your personal data
                                but not in any manner that would identify you personally.
                            </Typography>
                        </Grid>
                    </Grid>
                    {/* DISCLOSURE OF YOUR PERSONAL DATA */}
                    <Grid container mt={2}>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>3.</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography fontWeight="bold" sx={defaultFont}>
                                DISCLOSURE OF YOUR Personal DATA
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>3.1</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                We will share your personal data with third parties only in the ways that are
                                described in this Policy.
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>3.2</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                <u>Group, suppliers, subcontractors, service providers.</u> We keep your 
                                personal data confidential, but may disclose it to any member of our corporate 
                                group, our personnel, suppliers or subcontractors insofar as it is reasonably 
                                necessary for the purposes set out in this Policy.
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>3.3</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                <u>Government authorities.</u> In addition, we may disclose your personal data to the
                                extent that we are required to do so by law (which may include to government
                                bodies and law enforcement agencies); in connection with any legal proceedings
                                or prospective legal proceedings; and to establish, exercise or defend our legal
                                rights (including providing information to others for the purposes of fraud
                                prevention).
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>3.4</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                <u>Potential acquirers or investors.</u> If we are involved in a merger, acquisition, or
                                sale of all or a portion of our business or assets, the personal data we hold may
                                be included as part of that sale, in which case you will be notified via email, your
                                account and/or a prominent notice on the Platform of any changes in ownership
                                or use of your personal data, as well as any choices you may have.
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>3.5</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                <u>Enforcement.</u> We may also disclose your personal information to third parties in
                                order to enforce or apply the terms of agreements, to investigate potential
                                breaches, or to protect the rights, property or safety of us, our personnel or
                                customers, or others.
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>3.6</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                <u>Stores.</u> We may also disclose your personal data, to the extent necessary if that
                                is required, for example, for fulfilment of an order you make or in order to
                                investigate or prevent fraud.
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>3.7</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                We only permit our suppliers and subcontractors to process your personal data
                                for specified purposes and in accordance with our instructions. All our third party
                                service providers are required to take appropriate security measures to protect
                                your personal data.
                            </Typography>
                        </Grid>
                    </Grid>
                    {/* DATA RETENTION */}
                    <Grid container mt={2}>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>4.</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography fontWeight="bold" sx={defaultFont}>Data Retention</Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>4.1</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                We will only hold data about you for as long as necessary, bearing in mind the
                                purpose for which that data was collected, or as otherwise described in this
                                Policy.
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>4.2</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                To determine the appropriate retention period for personal data, we consider the
                                amount, nature, and sensitivity of the personal data, the potential risk of harm
                                from unauthorised use or disclosure of your personal data, the purposes for
                                which we process your personal data and whether we can achieve those
                                purposes through other means, and the applicable legal requirements.
                            </Typography>
                        </Grid>
                    </Grid>
                    {/* SECURITY */}
                    <Grid container mt={2}>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>5.</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography fontWeight="bold" sx={defaultFont}>Security</Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>5.1</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                We will take commercially reasonable, appropriate technical and organisational
                                measures to ensure a level of security appropriate to the risk that could be
                                encountered via the use of the Platform taking into account the likelihood and
                                severity those risks might pose to the rights and freedoms of our Platform
                                visitors and customers.
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>5.2</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                In particular, we will take precautions to protect against the accidental or
                                unlawful destruction, loss or alteration, and unauthorised disclosure of or access
                                to the personal data transmitted, stored or otherwise processed by us.
                            </Typography>
                        </Grid>
                    </Grid>
                    {/* INTERNATIONAL DATA TRANSFERS */}
                    <Grid container mt={2}>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>6.</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography fontWeight="bold" sx={defaultFont}>International Data Transfers</Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>6.1</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                Where necessary, there are agreements in place to ensure that personal data is
                                processed using appropriate safeguards that meet the requirements of data
                                protection laws. Such appropriate safeguards may include standard data
                                protection clauses adopted by a data protection regulator and approved by the
                                European Commission, such as the European Commission’s standard contractual
                                clauses, or other appropriate measures.
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>6.2</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                If you would like to find out more about these safeguards or if you have any
                                other queries or comments in relation to this Policy, please let us know by
                                emailing us at
                            </Typography>
                        </Grid>
                    </Grid>
                    {/* CHILDREN */}
                    <Grid container mt={2}>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>7.</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography fontWeight="bold" sx={defaultFont}>Children</Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>7.1</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                We do not make the Platform available to persons under the age of 18. For
                                more, please see our Terms and Conditions found here:[INSERT LINK].
                            </Typography>
                        </Grid>
                    </Grid>
                    {/* GENERAL */}
                    <Grid container mt={3}>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>8.</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography fontWeight="bold" sx={defaultFont}>General</Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>8.1</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                If you follow a link from the Platform to any third party platforms, you should be
                                aware that those Platforms may have their own privacy policies. We do not
                                accept any responsibility or liability for those Platforms. Please check the policies
                                of any third party Platforms before submitting any personal data to those
                                Platforms.
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>8.2</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                We may make changes to this Policy in the future, which will be posted on this
                                page. You should check this page from time to time to ensure you are aware of
                                any changes. Where appropriate we may notify you of changes by email.
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container>
                        <Grid item xs={0.5} sm={0.5} md={0.5} lg={0.5} xl={0.5} sx={justifyEnd}>
                            <Typography fontWeight="bold" sx={defaultFont}>8.3</Typography>
                        </Grid>
                        <Grid item xs={11} sm={11} md={11} lg={11} xl={11}>
                            <Typography sx={defaultFont}>
                                All questions, comments or enquiries should be directed to us. We will try to
                                respond to you within 48 hours or otherwise within a reasonable time.
                            </Typography>
                        </Grid>
                    </Grid>
                    {/* CONTACT US */}
                    <Grid container mt={3}>
                        <Typography sx={defaultFont}><b>CONTACT US</b></Typography>
                    </Grid>
                    <Grid container mt={2}>
                        <Typography sx={defaultFont}>
                            E-mail: <a href='info@thcard.io' target='_blank'>info@thcard.io</a>
                        </Typography>
                    </Grid>
                    {/* COOKIE POLICY */}
                    <Grid container mt={3} sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Typography fontWeight="bold">COOKIE POLICY</Typography>
                    </Grid>
                    <Grid container mt={3}>
                        <Typography fontWeight="bold" sx={defaultFont}>What are cookies?</Typography>
                    </Grid>
                    <Grid container mt={2}>
                        <Typography sx={defaultFont}>
                            As is common practice with almost all professional websites this site uses cookies, 
                            which are tiny files that are downloaded to your computer, to improve your experience. 
                            This page describes what information they gather, how we use it and why we sometimes need 
                            to store these cookies. We will also share how you can prevent these cookies from being 
                            stored however this may downgrade or ‘break’ certain elements of the sites functionality.
                            <Typography variant="body1" />
                            <Typography variant="body1" />
                            For more general information on cookies see the Wikipedia article on 
                            <a href='https://en.wikipedia.org/wiki/HTTP_cookie' target='_blank' rel="noreferrer">
                                {` HTTP Cookies`}
                            </a>.
                        </Typography>
                    </Grid>
                    <Grid container mt={3}>
                        <Typography fontWeight="bold" sx={defaultFont}>How we use cookies?</Typography>
                    </Grid>
                    <Grid container mt={2}>
                        <Typography sx={defaultFont}>
                            We use cookies for a variety of reasons detailed below. Unfortunately is most cases 
                            there are no industry standard options for disabling cookies without completely disabling 
                            the functionality and features they add to this site.
                            <Typography variant="body1" />
                            <Typography variant="body1" />
                            It is recommended that you leave on all cookies if you are not sure whether you need them or 
                            not in case they are used to provide a service that you use.
                        </Typography>
                    </Grid>
                    <Grid container mt={3}>
                        <Typography fontWeight="bold" sx={defaultFont}>Disabling cookies</Typography>
                    </Grid>
                    <Grid container mt={2}>
                        <Typography sx={defaultFont}>
                            You can prevent the setting of cookies by adjusting the settings on your browser
                            (see your browser Help for how to do this).
                            <Typography variant="body1" />
                            <Typography variant="body1" />
                            Be aware that disabling cookies will affect the functionality of this and many other 
                            websites that you visit. Disabling cookies usually results in also disabling certain 
                            functionality and features of the site. In our case, you will not be able to use the 
                            features of BigFan.io - therefore, it is strongly recommended that you do not disable cookies.
                        </Typography>
                    </Grid>
                    <Grid container mt={3}>
                        <Typography fontWeight="bold" sx={defaultFont}>The cookies we set</Typography>
                    </Grid>
                    <Grid container mt={2}>
                        <Typography sx={defaultFont}>
                            When you create an account with us then we will use cookies for the management of 
                            the signup process and general administration.
                            <Typography variant="body1" />
                            <Typography variant="body1" />
                            We use cookies to know when you are logged in and to enable you to securely use 
                            the application features. These cookies will usually be deleted when you log out 
                            however in some cases they may remain for up to 30 days afterwards to remember your 
                            site preferences.
                        </Typography>
                    </Grid>
                    <Grid container mt={3}>
                        <Typography fontWeight="bold" sx={defaultFont}>Third party cookies</Typography>
                    </Grid>
                    <Grid container mt={2}>
                        <Typography sx={defaultFont}>
                            In some special cases we also use cookies provided by trusted third parties. The following section 
                            details which third party cookies you might encounter through this site.
                            <Typography variant="body1" />
                            <Typography variant="body1" />
                            This site uses Google Analytics which is one of the most widespread and trusted analytics solution 
                            on the web for helping us to understand how you use the site and ways that we can improve your experience.
                            <Typography variant="body1" />
                            <Typography variant="body1" />
                            These cookies may track things such as how long you spend on the site and the pages that you visit so we 
                            can continue to produce engaging content.
                            <Typography variant="body1" />
                            <Typography variant="body1" />
                            For more information on Google Analytics cookies, see the 
                            <a 
                                href='https://developers.google.com/analytics/devguides/collection/analyticsjs/cookie-usage' 
                                target='_blank' 
                                rel="noreferrer"
                            >
                                official Google Analytics page
                            </a>.
                            <Typography variant="body1" />
                            <Typography variant="body1" />
                            As we sell products it’s important for us to understand statistics about how many of the visitors to our 
                            site actually make a purchase and as such this is the kind of data that these cookies will track. This is 
                            important to you as it means that we can accurately make business predictions that allow us to monitor our 
                            advertising and product costs to ensure the best possible price.
                        </Typography>
                    </Grid>
                    {/* </div> */}
                </Grid>
                {/* RIGHT SIDE */}
                <Grid item xs={1} sm={1} md={1} lg={2} xl={2} />
            </Grid>
        </Grid>
    );
};
